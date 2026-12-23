import { Room, RoomEvent, Track } from "livekit-client";
import { useCallback, useEffect, useRef, useState } from "react";
import { COUNTRIES, DEFAULT_COUNTRY, findCountryByDial } from "../data/countries.js";
import { trackEvent } from "../utils/analytics.js";
import { assetUrl } from "../utils/assets.js";
import {
  createTrackAudioMeter,
  formatCallDuration,
  loadSavedVisitor,
  saveVisitor,
  validateCallVisitor,
} from "../utils/audioMeter.js";
import { prefersReducedMotion, resizeCanvasToDisplay } from "../utils/canvas.js";
import { Icon } from "./Icon.jsx";

const AGENT_JOIN_TIMEOUT_MS = 20000;
const MAX_CALL_SECONDS = 5 * 60;

const STATE_LABELS = {
  connecting: "Connecting to RIA…",
  listening: "Listening… speak anytime",
  thinking: "RIA is thinking…",
  speaking: "RIA is speaking",
  error: "Connection issue",
};

const STATE_BADGES = {
  connecting: "Connecting",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking",
  error: "Disconnected",
};

function mapAgentState(rawState) {
  switch (rawState) {
    case "listening":
    case "thinking":
    case "speaking":
      return rawState;
    case "initializing":
    case "idle":
    default:
      return "connecting";
  }
}

export function RiaVoiceCallModal() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState("form"); // "form" | "call"
  const [agentState, setAgentState] = useState("connecting"); // "connecting" | "listening" | "thinking" | "speaking" | "error"

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dialCode, setDialCode] = useState(DEFAULT_COUNTRY.dialCode);
  const [formError, setFormError] = useState("");
  const [visitorName, setVisitorName] = useState("");

  const [micMuted, setMicMuted] = useState(false);
  const [speakerMuted, setSpeakerMuted] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [caption, setCaption] = useState("");
  const [callError, setCallError] = useState("");
  const [elapsed, setElapsed] = useState(0);

  const fabRef = useRef(null);
  const nameInputRef = useRef(null);
  const canvasRef = useRef(null);
  const remoteAudioRef = useRef(null);

  const roomRef = useRef(null);
  const micMeterRef = useRef(null);
  const agentMeterRef = useRef(null);
  const agentJoinTimerRef = useRef(null);
  const agentJoinedRef = useRef(false);
  const intentionalCloseRef = useRef(false);
  const lastSubmittedVisitorRef = useRef(null);

  const stateRef = useRef({
    agentState: "connecting",
    micMuted: false,
    speakerMuted: false,
  });

  useEffect(() => {
    stateRef.current = { agentState, micMuted, speakerMuted };
  }, [agentState, micMuted, speakerMuted]);

  const stopSession = useCallback(async () => {
    intentionalCloseRef.current = true;
    clearTimeout(agentJoinTimerRef.current);
    agentJoinedRef.current = false;

    micMeterRef.current?.destroy();
    micMeterRef.current = null;
    agentMeterRef.current?.destroy();
    agentMeterRef.current = null;

    if (remoteAudioRef.current) {
      remoteAudioRef.current.srcObject = null;
    }

    const activeRoom = roomRef.current;
    roomRef.current = null;
    if (activeRoom) {
      try {
        await activeRoom.disconnect(true);
      } catch {
        // Ignore disconnect errors
      }
    }
  }, []);

  const closeModal = useCallback(() => {
    stopSession();
    setOpen(false);
    setStage("form");
    setAgentState("connecting");
    setElapsed(0);
    setMicMuted(false);
    setSpeakerMuted(false);
    setAudioBlocked(false);
    setCaption("");
    setCallError("");
    fabRef.current?.focus();
  }, [stopSession]);

  // Listen for global "ria:open" events from TalkToRiaButton instances
  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      trackEvent("voice_call_open");
    };
    addEventListener("ria:open", onOpen);
    return () => removeEventListener("ria:open", onOpen);
  }, []);

  // Prefill visitor info from localStorage
  useEffect(() => {
    const saved = loadSavedVisitor();
    if (saved) {
      setName(saved.name || "");
      setPhone(saved.nationalPhone || "");
      if (saved.dialCode) {
        setDialCode(findCountryByDial(saved.dialCode).dialCode);
      }
    }
  }, []);

  // Focus first field when opening form; close cleanly on Escape
  useEffect(() => {
    if (!open) return;
    if (stage === "form") {
      setTimeout(() => nameInputRef.current?.focus(), 40);
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [open, stage, closeModal]);

  // Cleanup active room on unmount
  useEffect(() => () => void stopSession(), [stopSession]);

  // Call duration timer + 5-minute session cap
  useEffect(() => {
    if (!open || stage !== "call" || agentState === "error") return;
    setElapsed(0);
    const id = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (next >= MAX_CALL_SECONDS) {
          stopSession();
          setCallError("Demo calls are limited to 5 minutes. Start a new call anytime.");
          setAgentState("error");
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [open, stage, agentState, stopSession]);

  // Sync speaker mute to attached remote audio element
  useEffect(() => {
    if (remoteAudioRef.current) {
      remoteAudioRef.current.muted = speakerMuted;
    }
  }, [speakerMuted]);

  // 60fps real-time audio-reactive canvas around the circular AI agent orb
  useEffect(() => {
    if (!open || stage !== "call") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let smoothedLevel = 0.08;
    let speakMix = 0;
    let listenMix = 0;
    let thinkMix = 0;

    const draw = (ts) => {
      const t = ts / 1000;
      const dpr = resizeCanvasToDisplay(canvas, 2);
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.285;

      const {
        agentState: curState,
        micMuted: isMicMuted,
        speakerMuted: isSpkMuted,
      } = stateRef.current;

      let targetLevel = 0.08;
      if (curState === "listening") {
        const liveMic =
          !isMicMuted && micMeterRef.current ? micMeterRef.current.getLevel() : 0;
        targetLevel = Math.max(0.12, liveMic * 1.25);
      } else if (curState === "speaking") {
        const liveAgent =
          !isSpkMuted && agentMeterRef.current ? agentMeterRef.current.getLevel() : 0;
        if (liveAgent > 0.02) {
          targetLevel = Math.max(0.22, liveAgent * 1.35);
        } else {
          targetLevel = 0.28 + 0.14 * Math.sin(t * 7.2);
        }
      } else if (curState === "thinking") {
        targetLevel = 0.22 + 0.08 * Math.sin(t * 3.5);
      } else if (curState === "error") {
        targetLevel = 0.05;
      } else {
        targetLevel = 0.14 + 0.05 * Math.sin(t * 2.4);
      }

      smoothedLevel += (targetLevel - smoothedLevel) * 0.18;
      speakMix += ((curState === "speaking" ? 1 : 0) - speakMix) * 0.12;
      listenMix += ((curState === "listening" ? 1 : 0) - listenMix) * 0.12;
      thinkMix += ((curState === "thinking" ? 1 : 0) - thinkMix) * 0.12;

      ctx.clearRect(0, 0, w, h);

      // 1. Listening concentric ripples reacting to mic energy
      if (listenMix > 0.02) {
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const phase = (t * 0.72 + rIdx / 3) % 1;
          const rippleR = baseR * (1.06 + phase * (0.36 + smoothedLevel * 0.34));
          const alpha = (1 - phase) * (0.28 + smoothedLevel * 0.42) * listenMix;
          ctx.strokeStyle = `rgba(0, 220, 192, ${alpha.toFixed(3)})`;
          ctx.lineWidth = (2.2 - phase * 1.2) * dpr;
          ctx.beginPath();
          ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 2. Thinking orbital ring
      if (thinkMix > 0.02) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 2.2);
        const grad = ctx.createLinearGradient(-baseR * 1.2, 0, baseR * 1.2, 0);
        grad.addColorStop(0, `rgba(163, 192, 255, ${(0.05 * thinkMix).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(0, 220, 192, ${(0.85 * thinkMix).toFixed(3)})`);
        grad.addColorStop(1, `rgba(36, 99, 255, ${(0.95 * thinkMix).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.5 * dpr;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 1.16, 0, Math.PI * 1.25);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Radial audio equalizer bars driven by live mic or remote agent speech
      const barCount = 72;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.lineCap = "round";

      for (let i = 0; i < barCount; i++) {
        const angle = (i / barCount) * Math.PI * 2 - Math.PI / 2;
        const wave = Math.abs(
          Math.sin(i * 0.42 + t * (2.6 + speakMix * 3.8)) *
            Math.cos(i * 0.17 - t * (1.8 + listenMix * 1.4)) +
            0.35 * Math.sin(i * 0.9 + t * 6.2),
        );
        const amp =
          (0.04 + wave * smoothedLevel * (0.28 + speakMix * 0.34 + listenMix * 0.18)) *
          baseR;

        const rCol = Math.round(36 * (1 - listenMix));
        const gCol = Math.round(130 + 90 * listenMix + 40 * Math.sin(angle));
        const bCol = Math.round(255 - 45 * listenMix);
        const alpha = 0.28 + 0.68 * smoothedLevel * wave;

        ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = (2.2 + speakMix * 0.8) * dpr;
        const rStart = baseR * 1.07;
        const rEnd = rStart + amp;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * rStart, Math.sin(angle) * rStart);
        ctx.lineTo(Math.cos(angle) * rEnd, Math.sin(angle) * rEnd);
        ctx.stroke();
      }
      ctx.restore();

      if (!reduced && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [open, stage]);

  const connectWithVisitor = useCallback(
    async (visitor) => {
      await stopSession();
      intentionalCloseRef.current = false;
      lastSubmittedVisitorRef.current = visitor;

      setVisitorName(visitor.name);
      setStage("call");
      setAgentState("connecting");
      setMicMuted(false);
      setSpeakerMuted(false);
      setAudioBlocked(false);
      setCaption("");
      setCallError("");

      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
      });
      roomRef.current = room;

      const markAgentPresent = (participant) => {
        if (!participant || participant.isLocal) return;
        agentJoinedRef.current = true;
        clearTimeout(agentJoinTimerRef.current);
        const lkState = participant.attributes?.["lk.agent.state"];
        setAgentState(lkState ? mapAgentState(lkState) : "listening");
      };

      room.on(RoomEvent.ParticipantConnected, markAgentPresent);

      room.on(RoomEvent.ParticipantAttributesChanged, (changed, participant) => {
        if (!participant || participant.isLocal) return;
        agentJoinedRef.current = true;
        clearTimeout(agentJoinTimerRef.current);
        if ("lk.agent.state" in changed) {
          setAgentState(mapAgentState(changed["lk.agent.state"]));
        }
      });

      room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        if (!agentJoinedRef.current) return;
        const remoteSpeaking = speakers.some((p) => !p.isLocal);
        const localSpeaking = speakers.some((p) => p.isLocal);
        setAgentState((prev) => {
          if (prev === "error" || prev === "connecting") return prev;
          if (remoteSpeaking) return "speaking";
          if (prev === "speaking" && !remoteSpeaking) return "listening";
          if (localSpeaking && prev === "thinking") return "listening";
          return prev;
        });
      });

      room.on(RoomEvent.TrackSubscribed, (track, _pub, participant) => {
        markAgentPresent(participant);
        if (track.kind === Track.Kind.Audio) {
          if (remoteAudioRef.current) {
            track.attach(remoteAudioRef.current);
            remoteAudioRef.current.muted = stateRef.current.speakerMuted;
          }
          agentMeterRef.current?.destroy();
          agentMeterRef.current = createTrackAudioMeter(track.mediaStreamTrack);
        }
      });

      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        if (track.kind === Track.Kind.Audio) {
          track.detach();
          agentMeterRef.current?.destroy();
          agentMeterRef.current = null;
        }
      });

      room.on(RoomEvent.LocalTrackPublished, (publication) => {
        if (publication.kind === Track.Kind.Audio && publication.track?.mediaStreamTrack) {
          micMeterRef.current?.destroy();
          micMeterRef.current = createTrackAudioMeter(
            publication.track.mediaStreamTrack,
          );
        }
      });

      room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
        setAudioBlocked(!room.canPlaybackAudio);
      });

      room.on(RoomEvent.TranscriptionReceived, (segments) => {
        const text = segments
          .map((seg) => seg.text?.trim())
          .filter(Boolean)
          .join(" ");
        if (text) setCaption(text);
      });

      try {
        room.registerTextStreamHandler("lk.transcription", async (reader) => {
          try {
            const text = await reader.readAll();
            if (text?.trim()) setCaption(text.trim());
          } catch {
            // Ignore interrupted transcription stream
          }
        });
      } catch {
        // Ignore if handler registration is unsupported
      }

      room.on(RoomEvent.MediaDevicesError, () => {
        setCallError(
          "Microphone access is blocked. Allow microphone permission in your browser settings and try again.",
        );
        setAgentState("error");
      });

      room.on(RoomEvent.Disconnected, () => {
        clearTimeout(agentJoinTimerRef.current);
        if (!intentionalCloseRef.current) {
          setCallError("The voice call disconnected. Please try calling again.");
          setAgentState("error");
        }
      });

      try {
        const res = await fetch("/api/voice/token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: visitor.name,
            phone: visitor.phone,
            dialCode: visitor.dialCode,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.token || !data?.url) {
          throw new Error(data?.error || "Could not start voice call.");
        }

        await room.connect(data.url, data.token);
        await room.startAudio().catch(() => {});
        setAudioBlocked(!room.canPlaybackAudio);

        await room.localParticipant.setMicrophoneEnabled(true, {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        });

        // Attach local mic meter immediately if published synchronously
        const micPub = [...room.localParticipant.audioTrackPublications.values()][0];
        if (micPub?.track?.mediaStreamTrack) {
          micMeterRef.current?.destroy();
          micMeterRef.current = createTrackAudioMeter(micPub.track.mediaStreamTrack);
        }

        // Handle an agent that already joined before our TrackSubscribed listener fired
        room.remoteParticipants.forEach((participant) => markAgentPresent(participant));

        agentJoinTimerRef.current = setTimeout(() => {
          if (!agentJoinedRef.current && roomRef.current === room) {
            setCallError("RIA didn't pick up yet. Please try again in a moment.");
            setAgentState("error");
            void stopSession();
          }
        }, AGENT_JOIN_TIMEOUT_MS);

        trackEvent("voice_call_connected");
      } catch (err) {
        if (!intentionalCloseRef.current) {
          setCallError(
            err instanceof Error ? err.message : "Could not connect to RIA.",
          );
          setAgentState("error");
        }
        await stopSession();
        intentionalCloseRef.current = false;
      }
    },
    [stopSession],
  );

  const startLiveCall = async (e) => {
    e.preventDefault();
    const { visitor, error } = validateCallVisitor(name, phone, dialCode);
    if (error) {
      setFormError(error);
      return;
    }

    setFormError("");
    saveVisitor(visitor);
    await connectWithVisitor(visitor);
  };

  const toggleMic = async () => {
    const nextMuted = !micMuted;
    setMicMuted(nextMuted);
    const room = roomRef.current;
    if (room) {
      try {
        await room.localParticipant.setMicrophoneEnabled(!nextMuted, {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        });
      } catch {
        // Ignore toggle errors if room is disconnecting
      }
    }
  };

  const unlockAudio = async () => {
    const room = roomRef.current;
    if (!room) return;
    try {
      await room.startAudio();
      setAudioBlocked(!room.canPlaybackAudio);
    } catch {
      // Ignore user gesture failures
    }
  };

  const backToForm = () => {
    stopSession();
    setStage("form");
    setAgentState("connecting");
    setMicMuted(false);
    setSpeakerMuted(false);
    setAudioBlocked(false);
    setCaption("");
    setCallError("");
  };

  const activeCountry = findCountryByDial(dialCode);

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        className="fab"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="ria-voice-modal"
        onClick={() => {
          setOpen(true);
          trackEvent("voice_call_open");
        }}
      >
        <img
          src={assetUrl("/images/ria-avatar.webp")}
          width={192}
          height={192}
          alt=""
          loading="lazy"
        />
        <span>Talk to RIA</span>
      </button>

      {open && (
        <div
          className="vcall-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <section
            id="ria-voice-modal"
            className={`vcall-modal is-${stage === "call" ? agentState : "form"}`}
            role="dialog"
            aria-modal="true"
            aria-label="Talk to RIA real-time voice call"
          >
            <header className="vcall-head">
              <div className="vcall-brand">
                <img
                  src={assetUrl("/images/ria-avatar.webp")}
                  width={44}
                  height={44}
                  alt=""
                />
                <div>
                  <strong>RIA</strong>
                  <span>
                    {stage === "call"
                      ? STATE_BADGES[agentState]
                      : "Realtime Voice Agent"}
                  </span>
                </div>
              </div>

              <div className="vcall-head-right">
                {stage === "call" && agentState !== "error" && (
                  <span className="vcall-timer" aria-label="Call duration">
                    <i aria-hidden="true" />
                    {formatCallDuration(elapsed)}
                  </span>
                )}
                <button
                  type="button"
                  className="ib"
                  aria-label="Close voice call popup"
                  onClick={closeModal}
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
            </header>

            <audio ref={remoteAudioRef} autoPlay playsInline hidden />

            {stage === "form" ? (
              <form className="vcall-form" onSubmit={startLiveCall} noValidate>
                <div className="vcall-form-orb" aria-hidden="true">
                  <img
                    src={assetUrl("/images/ria-avatar.webp")}
                    width={96}
                    height={96}
                    alt=""
                  />
                </div>
                <h2>Talk to RIA live</h2>
                <p>
                  Enter your name and mobile number before connecting your voice
                  call.
                </p>

                <div className="field">
                  <label htmlFor="vc-name">Full name</label>
                  <input
                    ref={nameInputRef}
                    id="vc-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    aria-invalid={!!formError}
                    onChange={(e) => {
                      setName(e.target.value);
                      setFormError("");
                    }}
                  />
                </div>

                <div className="field">
                  <label htmlFor="vc-phone">Mobile number</label>
                  <div className="vcall-phone-row">
                    <select
                      aria-label="Country dial code"
                      value={dialCode}
                      onChange={(e) => {
                        setDialCode(e.target.value);
                        setFormError("");
                      }}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.dialCode}>
                          {c.flag} {c.dialCode} ({c.code})
                        </option>
                      ))}
                    </select>
                    <input
                      id="vc-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder={activeCountry.placeholder}
                      value={phone}
                      aria-invalid={!!formError}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setFormError("");
                      }}
                    />
                  </div>
                </div>

                {formError && (
                  <p className="err" role="alert">
                    {formError}
                  </p>
                )}

                <button type="submit" className="btn solid vcall-submit">
                  <Icon name="phone" size={18} />
                  Start Voice Call
                </button>
              </form>
            ) : (
              <div className="vcall-stage">
                <div className={`vcall-orb-box is-${agentState}`}>
                  <canvas
                    ref={canvasRef}
                    className="vcall-canvas"
                    aria-hidden="true"
                  />
                  <span className="vcall-ring vcall-ring-1" aria-hidden="true" />
                  <span className="vcall-ring vcall-ring-2" aria-hidden="true" />
                  <span className="vcall-orbit" aria-hidden="true" />
                  <div className="vcall-orb">
                    <img
                      src={assetUrl("/images/ria-avatar.webp")}
                      width={192}
                      height={192}
                      alt="RIA AI voice agent"
                    />
                  </div>
                </div>

                <div className="vcall-status" aria-live="polite">
                  {visitorName && (
                    <span className="vcall-caller">Hi, {visitorName}</span>
                  )}
                  <h3>{STATE_LABELS[agentState]}</h3>
                  <p className={`vcall-caption ${callError ? "is-error" : ""}`}>
                    {callError ||
                      caption ||
                      (agentState === "listening"
                        ? "Speak clearly — RIA is listening."
                        : agentState === "speaking"
                          ? "Real-time AI voice active."
                          : agentState === "thinking"
                            ? "Thinking of a response…"
                            : "Connecting your encrypted voice channel…")}
                  </p>
                </div>

                {audioBlocked && agentState !== "error" && (
                  <button
                    type="button"
                    className="chip on vcall-unlock-audio"
                    onClick={unlockAudio}
                  >
                    Tap to enable call audio
                  </button>
                )}

                <div className="vcall-controls">
                  {agentState === "error" && lastSubmittedVisitorRef.current ? (
                    <button
                      type="button"
                      className="btn solid"
                      onClick={() =>
                        void connectWithVisitor(lastSubmittedVisitorRef.current)
                      }
                    >
                      <Icon name="phone" size={18} />
                      Reconnect
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        className={`vcall-ctrl ${micMuted ? "muted" : ""}`}
                        aria-pressed={micMuted}
                        aria-label={
                          micMuted ? "Unmute microphone" : "Mute microphone"
                        }
                        onClick={() => void toggleMic()}
                      >
                        <Icon name={micMuted ? "micOff" : "mic"} size={20} />
                        <span>{micMuted ? "Muted" : "Mic"}</span>
                      </button>

                      <button
                        type="button"
                        className={`vcall-ctrl ${speakerMuted ? "muted" : ""}`}
                        aria-pressed={speakerMuted}
                        aria-label={
                          speakerMuted ? "Unmute speaker" : "Mute speaker"
                        }
                        onClick={() => setSpeakerMuted(!speakerMuted)}
                      >
                        <Icon
                          name={speakerMuted ? "soundOff" : "sound"}
                          size={20}
                        />
                        <span>{speakerMuted ? "Audio off" : "Audio"}</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    className="vcall-ctrl"
                    onClick={backToForm}
                  >
                    <span>Edit info</span>
                  </button>

                  <button
                    type="button"
                    className="vcall-end"
                    aria-label="End call"
                    onClick={closeModal}
                  >
                    <Icon name="phoneOff" size={20} />
                    <span>End call</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
