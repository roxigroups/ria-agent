from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, timezone
import json
import logging
import os
from pathlib import Path
import re
import time
from collections.abc import AsyncIterable
from typing import Annotated, Literal

import numpy as np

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
LOG_DIR = Path(os.getenv("CALL_LOG_DIR", os.path.join(os.path.dirname(__file__), "logs")))

# Bias Whisper toward Devanagari Hindi & English business terms (never Urdu/Arabic script)
STT_PROMPT = "नमस्ते, हाँ, कलेक्शन, मार्केटिंग, ऑर्डर, पेमेंट, RIA, Roxy, Tally, Zoho Books, Busy, WhatsApp."

STT_PROMPT_LEAKS = (
    "indian and global business voice conversation",
    "common erp terms",
    "common terms: ria, roxy, tally",
    "ria, roxy, tally, zoho books, busy, whatsapp",
    "नमस्ते, हाँ, कलेक्शन, मार्केटिंग",
)

URDU_SCRIPT_RE = re.compile(r"[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]")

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


def is_stt_noise(text: str) -> bool:
    clean = (text or "").strip()
    if not clean or not re.search(r"[^\W_]", clean):
        return True
    lowered = clean.lower()
    if any(leak in lowered for leak in STT_PROMPT_LEAKS):
        return True
    normalized = re.sub(r"[^\w\s]", "", lowered).strip()
    return (
        clean in STT_HALLUCINATION_BLACKLIST
        or lowered in STT_HALLUCINATION_BLACKLIST
        or normalized in STT_HALLUCINATION_BLACKLIST
    )


def _write_log_sync(record: dict) -> None:
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    day = datetime.now(IST).strftime("%Y-%m-%d")
    log_path = LOG_DIR / f"calls-{day}.jsonl"
    with log_path.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(record, ensure_ascii=False) + "\n")


def log_call_event(record: dict) -> None:
    record.setdefault("timestamp_ist", datetime.now(IST).isoformat())
    try:
        loop = asyncio.get_running_loop()
        loop.create_task(asyncio.to_thread(_write_log_sync, record))
    except RuntimeError:
        _write_log_sync(record)

GREETING_NAME_FORMS = {
    "en": ("Hi,", "Hi {name},"),
    "te": ("నమస్తే,", "నమస్తే {name} గారు,"),
    "hi": ("नमस्ते,", "नमस्ते {name} जी,"),
}

DEMO_EXIT_CLAUSE = (
    " IMPORTANT: If the visitor asks about RIA itself (pricing, subscription cost, plans, trial, "
    "integrations, or booking a team call) OR says 'stop the demo', they left the role-play — "
    "IMMEDIATELY call `end_agent_demo` with outcome 'STOPPED' and answer as RIA's advisor."
)

AGENT_DEMO_CONFIGS = {
    "collection": {
        "label": "Collection Agent",
        "start_instruction": (
            "Demo started for {company}. Greet the retailer in character, "
            "mention {context}, and politely ask when they expect to clear it."
        ),
        "rules": (
            "LIVE COLLECTION DEMO IN PROGRESS. You are RIA's Collection Agent calling a retailer "
            "on behalf of {company}; the visitor is playing the retailer. {context}. "
            "Stay in character in 1-2 short spoken sentences, be polite and firm, and steer toward a "
            "clear payment outcome (payment date, partial payment, already paid, dispute, or callback)."
            + DEMO_EXIT_CLAUSE
        ),
    },
    "marketing": {
        "label": "Marketing Agent",
        "start_instruction": (
            "Demo started for {company}. Greet the prospect warmly as RIA's Marketing Agent, "
            "share {context}, and ask one brief qualifying question about their interest."
        ),
        "rules": (
            "LIVE MARKETING DEMO IN PROGRESS. You are RIA's Marketing Agent calling a business lead "
            "on behalf of {company}; the visitor is playing the prospect. {context}. "
            "Stay in character in 1-2 short spoken sentences, qualify interest/quantity/callback time, "
            "and never invent extra pricing." + DEMO_EXIT_CLAUSE
        ),
    },
    "ordering": {
        "label": "Ordering Agent",
        "start_instruction": (
            "Demo started for {company}. Greet the retailer warmly as RIA's Ordering Agent "
            "for {context}, and ask which items or quantities they want to book today."
        ),
        "rules": (
            "LIVE ORDERING DEMO IN PROGRESS. You are RIA's Ordering Agent speaking with a regular retailer "
            "for {company}; {context}. Stay in character in 1-2 short spoken sentences, capture product names "
            "and quantities clearly, repeat back to confirm the picklist order, and steer to order confirmation "
            "or callback." + DEMO_EXIT_CLAUSE
        ),
    },
}


def build_demo_context(agent_type: str) -> str:
    if agent_type == "collection":
        return demo_invoice()
    if agent_type == "marketing":
        return "their seasonal distributor scheme and new product rollout"
    return "their weekly stock replenishment order"


def boost_audio_frame(frame: rtc.AudioFrame, gain: float) -> rtc.AudioFrame:
    if gain <= 1.01 or not frame.data:
        return frame
    samples = np.frombuffer(frame.data, dtype=np.int16).astype(np.float32) / 32768.0
    boosted = np.tanh(samples * gain) * (32767.0 * 0.96)
    pcm = np.clip(np.rint(boosted), -32768, 32767).astype(np.int16)
    return rtc.AudioFrame(
        data=pcm.tobytes(),
        sample_rate=frame.sample_rate,
        num_channels=frame.num_channels,
        samples_per_channel=frame.samples_per_channel,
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
        self._demo_type: str | None = None
        self._demo_company: str | None = None
        self._demo_context = ""
        self._tts_gain = max(0.5, min(2.5, _env_float("TTS_GAIN", 1.65)))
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
            ):
                transcript = ev.alternatives[0].text
                if self._is_echo(transcript):
                    if ev.type == stt.SpeechEventType.FINAL_TRANSCRIPT:
                        logger.info("Ignoring speaker echo: %r", transcript)
                    continue
                if ev.type == stt.SpeechEventType.FINAL_TRANSCRIPT and is_stt_noise(
                    transcript
                ):
                    logger.info("Filtered STT noise/prompt leak: %r", transcript)
                    continue
            yield ev

    async def tts_node(self, text: AsyncIterable[str], model_settings: ModelSettings):
        self._previous_spoken, self._spoken_text = self._spoken_text, ""

        async def remember(chunks: AsyncIterable[str]):
            async for chunk in chunks:
                self._spoken_text += chunk
                yield chunk

        async for frame in Agent.default.tts_node(self, remember(text), model_settings):
            yield boost_audio_frame(frame, self._tts_gain)

    @llm.function_tool
    async def start_agent_demo(
        self,
        agent_type: Annotated[
            Literal["collection", "marketing", "ordering"],
            "Which RIA voice agent to demonstrate: collection, marketing, or ordering",
        ],
        company_name: Annotated[
            str, "The visitor's business or company name for the live demo call"
        ],
    ) -> str:
        """Start a live voice role-play for RIA Collection, Marketing, or Ordering Agent."""
        chosen = agent_type if agent_type in AGENT_DEMO_CONFIGS else "collection"
        cleaned_company = (company_name or "").strip()
        if not cleaned_company or cleaned_company.lower() in (
            (self._visitor_name or "").strip().lower(),
            "ria",
        ):
            cleaned_company = "your company"
        self._demo_type = chosen
        self._demo_company = cleaned_company
        self._demo_context = build_demo_context(chosen)
        cfg = AGENT_DEMO_CONFIGS[chosen]
        logger.info("Started %s demo for %s", chosen, self._demo_company)
        log_call_event(
            {
                "event": "demo_started",
                "agent_type": chosen,
                "company": self._demo_company,
                "visitor_name": self._visitor_name,
            }
        )
        return cfg["start_instruction"].format(
            company=self._demo_company, context=self._demo_context
        )

    @llm.function_tool
    async def end_agent_demo(
        self,
        outcome: Annotated[
            str,
            "Captured outcome, e.g. PTP-DATE, QUALIFIED, ORDER-CONFIRMED, CALLBACK, or STOPPED",
        ],
    ) -> str:
        """End the active live agent role-play after closing or if the visitor stops it."""
        company = self._demo_company or "your business"
        chosen = self._demo_type or "collection"
        label = AGENT_DEMO_CONFIGS.get(chosen, AGENT_DEMO_CONFIGS["collection"])["label"]
        self._demo_type = None
        self._demo_company = None
        self._demo_context = ""
        log_call_event(
            {
                "event": "demo_ended",
                "agent_type": chosen,
                "company": company,
                "outcome": outcome,
                "visitor_name": self._visitor_name,
            }
        )
        if outcome.strip().upper() == "STOPPED":
            return (
                "Demo ended early. Respond as RIA's multi-agent advisor directly to what the visitor asked."
            )
        return (
            f"{label} demo ended ({outcome}) for {company}. In 1-2 sentences summarize what RIA "
            "captured from that call as structured data, and ask if they'd like to explore another agent or schedule setup."
        )

    async def on_user_turn_completed(
        self, turn_ctx: llm.ChatContext, new_message: llm.ChatMessage
    ) -> None:
        text = (new_message.text_content or "").strip()
        if is_stt_noise(text):
            logger.info("Dropped STT hallucination/noise: %r", text)
            raise StopResponse()

    def llm_node(
        self,
        chat_ctx: llm.ChatContext,
        tools: list[llm.Tool],
        model_settings: ModelSettings,
    ):
        chat_ctx = chat_ctx.copy()
        chat_ctx.truncate(max_items=int(os.getenv("LLM_MAX_CONTEXT_ITEMS", "12")))
        user_texts = [
            (getattr(m, "text_content", "") or "")
            for m in chat_ctx.items
            if getattr(m, "role", None) == "user"
        ]
        if any(URDU_SCRIPT_RE.search(t) for t in user_texts):
            chat_ctx.add_message(
                role="system",
                content=(
                    "SCRIPT GUARD: Speech-to-text transcribed the caller's Hindi words in Urdu/Arabic "
                    "script. NEVER output Arabic or Urdu script. Reply strictly in Hindi Devanagari "
                    "script (हिंदी), e.g., नमस्ते, बिल्कुल।"
                ),
            )
        if self._demo_company and self._demo_type in AGENT_DEMO_CONFIGS:
            cfg = AGENT_DEMO_CONFIGS[self._demo_type]
            chat_ctx.add_message(
                role="system",
                content=cfg["rules"].format(
                    company=self._demo_company, context=self._demo_context
                ),
            )
        return Agent.default.llm_node(self, chat_ctx, tools, model_settings)


def make_stt(vad) -> openai.STT:
    model = os.getenv("OPENAI_STT_MODEL", "gpt-4o-mini-transcribe")
    lang = os.getenv("OPENAI_STT_LANGUAGE", "auto").strip().lower()
    noise_mode = os.getenv("OPENAI_STT_NOISE_REDUCTION", "near_field").strip()
    kwargs: dict = {}
    if lang in ("auto", "none", "detect", ""):
        kwargs["detect_language"] = True
    else:
        kwargs["language"] = lang
        kwargs["detect_language"] = False
    if noise_mode and noise_mode.lower() not in ("off", "none"):
        kwargs["noise_reduction_type"] = noise_mode

    if model == "gpt-live-transcribe":
        return openai.STT(model=model, prompt=STT_PROMPT, vad=vad, **kwargs)
    return openai.STT(model=model, prompt=STT_PROMPT, use_realtime=True, **kwargs)


def prewarm(proc: JobProcess) -> None:
    proc.userdata["vad"] = silero.VAD.load(
        min_silence_duration=_env_float("VAD_MIN_SILENCE_DURATION", 0.65),
        min_speech_duration=_env_float("VAD_MIN_SPEECH_DURATION", 0.35),
        activation_threshold=_env_float("VAD_ACTIVATION_THRESHOLD", 0.78),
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
    call_started_at = time.monotonic()
    logger.info("Visitor joined: %s (%s)", participant.identity, visitor_name or "anon")
    log_call_event(
        {
            "event": "call_started",
            "room": ctx.room.name,
            "participant": participant.identity,
            "visitor_name": visitor_name,
            "visitor_phone": visitor_phone,
        }
    )

    agent = RiaVoiceAgent(visitor_name=visitor_name, visitor_phone=visitor_phone)
    tts_lang = os.getenv(
        "SMALLEST_TTS_LANGUAGE",
        os.getenv("SMALLEST_NUMBER_LANGUAGE", "auto"),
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
            voice_id=os.getenv("SMALLEST_TTS_VOICE_ID", "mishka"),
            language=tts_lang,
            sample_rate=int(os.getenv("SMALLEST_TTS_SAMPLE_RATE", "24000")),
            speed=_env_float("SMALLEST_TTS_SPEED", 1.05),
        ),
        turn_handling={
            "turn_detection": "vad",
            "endpointing": {
                "min_delay": _env_float("ENDPOINTING_MIN_DELAY", 0.85),
                "max_delay": _env_float("ENDPOINTING_MAX_DELAY", 3.5),
            },
            "interruption": {
                "min_duration": _env_float("INTERRUPTION_MIN_DURATION", 0.55),
                "min_words": int(os.getenv("INTERRUPTION_MIN_WORDS", "2")),
                "false_interruption_timeout": _env_float("FALSE_INTERRUPTION_TIMEOUT", 2.0),
                "resume_false_interruption": True,
            },
        },
        transcription_timeout=_env_float("TRANSCRIPTION_TIMEOUT", 2.5),
        aec_warmup_duration=_env_float("AEC_WARMUP_DURATION", 0.5),
    )

    @session.on("agent_state_changed")
    def _on_state_changed(ev) -> None:
        new_state = getattr(ev, "new_state", str(ev))
        agent.set_agent_speaking(new_state == "speaking")

    @session.on("conversation_item_added")
    def _on_conversation_item(ev) -> None:
        item = getattr(ev, "item", None)
        role = getattr(item, "role", None)
        text = (getattr(item, "text_content", "") or "").strip()
        if role in ("user", "assistant") and text:
            logger.info(
                "CONVERSATION_TURN room=%s visitor=%s role=%s text=%s",
                ctx.room.name,
                visitor_name or participant.identity,
                role,
                text,
            )
            log_call_event(
                {
                    "event": "turn",
                    "room": ctx.room.name,
                    "visitor_name": visitor_name,
                    "visitor_phone": visitor_phone,
                    "role": role,
                    "text": text,
                }
            )

    @session.on("close")
    def _on_close(_ev) -> None:
        log_call_event(
            {
                "event": "call_ended",
                "room": ctx.room.name,
                "participant": participant.identity,
                "visitor_name": visitor_name,
                "duration_seconds": round(time.monotonic() - call_started_at, 1),
            }
        )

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
            num_idle_processes=int(os.getenv("NUM_IDLE_PROCESSES", "1")),
            port=int(os.getenv("WORKER_HTTP_PORT", "8082")),
        )
    )
