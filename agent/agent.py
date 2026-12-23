from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, timezone
import json
import logging
import os
import re
import time
from collections.abc import AsyncIterable
from typing import Annotated

from dotenv import load_dotenv
from livekit import rtc
from livekit.agents import (
    Agent,
    AgentSession,
    JobContext,
    JobExecutorType,
    JobProcess,
    ModelSettings,
    StopResponse,
    WorkerOptions,
    cli,
    llm,
    stt,
)
from livekit.plugins import openai, silero, smallestai

from prompts import INSTRUCTIONS, WELCOME_MESSAGES

load_dotenv(override=True)

logger = logging.getLogger("ria-voice-agent")
logger.setLevel(logging.INFO)

IST = timezone(timedelta(hours=5, minutes=30))

STT_PROMPT = (
    "Indian and global business voice conversation (English, Telugu, Hindi, and common ERP terms). "
    "Common terms: RIA, Roxy, Tally, Zoho Books, Busy, WhatsApp, payment, invoice, due, collection, follow-up."
)

STT_HALLUCINATION_BLACKLIST = {
    "धन्यवाद",
    "धन्यवाद।",
    "देखने के लिए धन्यवाद",
    "वीडियो देखने के लिए धन्यवाद",
    "कृपया सब्सक्राइब करें",
    "लाइक करें",
    "thank you for watching",
    "thanks for watching",
    "subtitles by",
    "please subscribe",
    "you",
}

GREETING_NAME_FORMS = {
    "en": ("Hi,", "Hi {name},"),
    "te": ("నమస్తే,", "నమస్తే {name} గారు,"),
    "hi": ("नमस्ते,", "नमस्ते {name} जी,"),
}

DEMO_RULES = (
    "LIVE DEMO IN PROGRESS. You are RIA making a collection call to a retailer on behalf "
    "of {company}; the visitor is playing the retailer. Sample invoice: {invoice}. "
    "Stay fully in character for 1-2 short spoken sentences at a time, be polite and firm, "
    "and steer toward a clear payment outcome (payment date, partial payment, already paid, "
    "dispute, or callback). If the visitor steps out of role to ask about RIA or asks to "
    "stop the demo, call `end_collection_demo` with outcome STOPPED immediately."
)


def _env_float(name: str, default: float) -> float:
    return float(os.getenv(name, str(default)))


def add_name_to_greeting(greeting: str, name: str, language: str) -> str:
    opening, with_name = GREETING_NAME_FORMS.get(language, ("", ""))
    if opening and greeting.startswith(opening):
        return with_name.format(name=name) + greeting[len(opening) :]
    return greeting


def read_visitor(participant: rtc.RemoteParticipant) -> tuple[str, str]:
    name = re.sub(r"\s+", " ", participant.name or "").strip()[:60]
    if name.lower() in ("guest", "guest user"):
        name = ""
    try:
        metadata = json.loads(participant.metadata or "{}")
    except ValueError:
        metadata = {}
    phone = metadata.get("phone", "") if isinstance(metadata, dict) else ""
    if not isinstance(phone, str) or not re.fullmatch(r"\+\d{7,16}", phone.strip()):
        phone = ""
    return name, phone.strip()


def visitor_context(name: str, phone: str) -> str:
    if not name and not phone:
        return ""
    lines = ["\nVISITOR DETAILS (collected before the call):"]
    if name:
        lines.append(f"Name: {name}")
    if phone:
        lines.append(
            f"Phone: {phone} (already collected; do not ask for their phone number again)."
        )
    return "\n".join(lines)


def demo_invoice() -> str:
    due = datetime.now(IST).date() - timedelta(days=12)
    return f"invoice INV-2047 for 48,750 rupees, due on {due:%d %B %Y} (12 days overdue)"


def echo_score(heard: str, spoken: str) -> float:
    heard_words = set(re.findall(r"[^\W_]{2,}", heard.lower()))
    spoken_words = set(re.findall(r"[^\W_]{2,}", spoken.lower()))
    if not heard_words or not spoken_words:
        return 0.0
    return len(heard_words & spoken_words) / len(heard_words)


class RiaVoiceAgent(Agent):
    def __init__(self, visitor_name: str = "", visitor_phone: str = "") -> None:
        context = visitor_context(visitor_name, visitor_phone)
        super().__init__(instructions=INSTRUCTIONS + context)
        self._visitor_name = visitor_name
        self._visitor_phone = visitor_phone
        self._demo_company: str | None = None
        self._demo_invoice = ""
        self._spoken_text = ""
        self._previous_spoken = ""
        self._agent_speaking = False
        self._agent_stopped_at = 0.0

    def set_agent_speaking(self, speaking: bool) -> None:
        if self._agent_speaking and not speaking:
            self._agent_stopped_at = time.monotonic()
        self._agent_speaking = speaking

    def _is_echo(self, text: str) -> bool:
        in_window = self._agent_speaking or (time.monotonic() - self._agent_stopped_at < 1.2)
        spoken = f"{self._previous_spoken} {self._spoken_text}"
        return in_window and bool(text.strip()) and echo_score(text, spoken) >= 0.72

    async def stt_node(
        self, audio: AsyncIterable[rtc.AudioFrame], model_settings: ModelSettings
    ):
        async for ev in Agent.default.stt_node(self, audio, model_settings):
            if (
                isinstance(ev, stt.SpeechEvent)
                and ev.type
                in (
                    stt.SpeechEventType.INTERIM_TRANSCRIPT,
                    stt.SpeechEventType.FINAL_TRANSCRIPT,
                )
                and ev.alternatives
                and self._is_echo(ev.alternatives[0].text)
            ):
                if ev.type == stt.SpeechEventType.FINAL_TRANSCRIPT:
                    logger.info("Ignoring speaker echo: %r", ev.alternatives[0].text)
                continue
            yield ev

    async def tts_node(self, text: AsyncIterable[str], model_settings: ModelSettings):
        self._previous_spoken, self._spoken_text = self._spoken_text, ""

        async def remember(chunks: AsyncIterable[str]):
            async for chunk in chunks:
                self._spoken_text += chunk
                yield chunk

        async for frame in Agent.default.tts_node(self, remember(text), model_settings):
            yield frame

    @llm.function_tool
    async def start_collection_demo(
        self,
        company_name: Annotated[
            str, "The visitor's company name for the live collection-call role-play"
        ],
    ) -> str:
        """Start a live collection-call demo role-play once the visitor shares their company."""
        self._demo_company = company_name.strip() or "your company"
        self._demo_invoice = demo_invoice()
        logger.info("Started collection demo for %s", self._demo_company)
        return (
            f"Demo started for {self._demo_company}. Greet the retailer in character, "
            f"mention {self._demo_invoice}, and politely ask when they expect to clear it."
        )

    @llm.function_tool
    async def end_collection_demo(
        self,
        outcome: Annotated[
            str, "Outcome such as PTP-DATE, PAID-VERIFY, DISPUTE, CALLBACK, or STOPPED"
        ],
    ) -> str:
        """End the live collection-call role-play after closing or if the visitor stops it."""
        company = self._demo_company or "your business"
        self._demo_company = None
        if outcome.strip().upper() == "STOPPED":
            return (
                "Demo ended early. Respond as RIA's advisor directly to what the visitor asked."
            )
        return (
            f"Demo ended ({outcome}) for {company}. Briefly summarize in 1-2 sentences what RIA "
            "captured (outcome and next step) and ask if they'd like to schedule a setup."
        )

    async def on_user_turn_completed(
        self, turn_ctx: llm.ChatContext, new_message: llm.ChatMessage
    ) -> None:
        text = (new_message.text_content or "").strip()
        if not re.search(r"[^\W_]", text):
            raise StopResponse()

        normalized = re.sub(r"[^\w\s]", "", text.lower()).strip()
        if (
            text in STT_HALLUCINATION_BLACKLIST
            or text.lower() in STT_HALLUCINATION_BLACKLIST
            or normalized in STT_HALLUCINATION_BLACKLIST
        ):
            logger.info("Dropped STT hallucination: %r", text)
            raise StopResponse()

    def llm_node(
        self,
        chat_ctx: llm.ChatContext,
        tools: list[llm.Tool],
        model_settings: ModelSettings,
    ):
        chat_ctx = chat_ctx.copy()
        chat_ctx.truncate(max_items=int(os.getenv("LLM_MAX_CONTEXT_ITEMS", "12")))
        if self._demo_company:
            chat_ctx.add_message(
                role="system",
                content=DEMO_RULES.format(
                    company=self._demo_company, invoice=self._demo_invoice
                ),
            )
        return Agent.default.llm_node(self, chat_ctx, tools, model_settings)


def make_stt(vad) -> openai.STT:
    model = os.getenv("OPENAI_STT_MODEL", "gpt-4o-mini-transcribe")
    lang = os.getenv("OPENAI_STT_LANGUAGE", "auto").strip().lower()
    kwargs: dict = {}
    if lang in ("auto", "none", "detect", ""):
        kwargs["detect_language"] = True
    else:
        kwargs["language"] = lang
        kwargs["detect_language"] = False

    if model == "gpt-live-transcribe":
        return openai.STT(model=model, prompt=STT_PROMPT, vad=vad, **kwargs)
    return openai.STT(model=model, prompt=STT_PROMPT, use_realtime=True, **kwargs)


def prewarm(proc: JobProcess) -> None:
    proc.userdata["vad"] = silero.VAD.load(
        min_silence_duration=_env_float("VAD_MIN_SILENCE_DURATION", 0.5),
        min_speech_duration=_env_float("VAD_MIN_SPEECH_DURATION", 0.3),
        activation_threshold=_env_float("VAD_ACTIVATION_THRESHOLD", 0.65),
    )


async def entrypoint(ctx: JobContext) -> None:
    logger.info("Connecting to LiveKit room %s", ctx.room.name)
    await ctx.connect()

    try:
        participant = await ctx.wait_for_participant()
    except RuntimeError:
        logger.info("Visitor disconnected from %s before agent joined", ctx.room.name)
        return

    visitor_name, visitor_phone = read_visitor(participant)
    logger.info("Visitor joined: %s (%s)", participant.identity, visitor_name or "anon")

    agent = RiaVoiceAgent(visitor_name=visitor_name, visitor_phone=visitor_phone)
    tts_lang = os.getenv(
        "SMALLEST_TTS_LANGUAGE",
        os.getenv("SMALLEST_NUMBER_LANGUAGE", "en"),
    )

    session = AgentSession(
        vad=ctx.proc.userdata["vad"],
        stt=make_stt(ctx.proc.userdata["vad"]),
        llm=openai.LLM(
            model=os.getenv("OPENAI_LLM_MODEL", "gpt-4.1"),
            temperature=_env_float("OPENAI_TEMPERATURE", 0.4),
            max_completion_tokens=int(os.getenv("OPENAI_MAX_COMPLETION_TOKENS", "260")),
        ),
        tts=smallestai.TTS(
            model=os.getenv("SMALLEST_TTS_MODEL", "lightning_v3.1_pro"),
            voice_id=os.getenv("SMALLEST_TTS_VOICE_ID", "voice_mLYWPFWFVA"),
            language=tts_lang,
            sample_rate=int(os.getenv("SMALLEST_TTS_SAMPLE_RATE", "24000")),
            speed=_env_float("SMALLEST_TTS_SPEED", 1.05),
        ),
    )

    @session.on("agent_state_changed")
    def _on_state_changed(ev) -> None:
        new_state = getattr(ev, "new_state", str(ev))
        agent.set_agent_speaking(new_state == "speaking")

    await session.start(room=ctx.room, agent=agent)

    greeting_lang = os.getenv("GREETING_LANGUAGE", "en").strip().lower()
    if greeting_lang not in WELCOME_MESSAGES:
        greeting_lang = "en"
    greeting = WELCOME_MESSAGES[greeting_lang].strip()
    if visitor_name:
        greeting = add_name_to_greeting(greeting, visitor_name, greeting_lang)

    await asyncio.sleep(0.25)
    await session.say(greeting, allow_interruptions=True)
    logger.info("RIA voice session ready for %s", participant.identity)


if __name__ == "__main__":
    cli.run_app(
        WorkerOptions(
            entrypoint_fnc=entrypoint,
            prewarm_fnc=prewarm,
            job_executor_type=JobExecutorType.THREAD,
            port=int(os.getenv("WORKER_HTTP_PORT", "8082")),
        )
    )
