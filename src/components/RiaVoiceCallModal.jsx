import { useCallback, useEffect, useRef, useState } from "react";
import { COUNTRIES, DEFAULT_COUNTRY, findCountryByDial } from "../data/countries.js";
import { trackEvent } from "../utils/analytics.js";
import { assetUrl } from "../utils/assets.js";
import {
  createMicAudioMeter,
  formatCallDuration,
  loadSavedVisitor,
  saveVisitor,
  validateCallVisitor,
} from "../utils/audioMeter.js";
import { prefersReducedMotion, resizeCanvasToDisplay } from "../utils/canvas.js";
import { Icon } from "./Icon.jsx";

const STATE_LABELS = {
  connecting: "Connecting to RIA…",
  listening: "Listening… speak anytime",
  thinking: "RIA is thinking…",
  speaking: "RIA is speaking",
};

const STATE_BADGES = {
  connecting: "Connecting",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking",
};

export function RiaVoiceCallModal() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState("form"); // "form" | "call"
  const [agentState, setAgentState] = useState("connecting"); // "connecting" | "listening" | "thinking" | "speaking"

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dialCode, setDialCode] = useState(DEFAULT_COUNTRY.dialCode);
  const [formError, setFormError] = useState("");
  const [visitorName, setVisitorName] = useState("");

  const [micMuted, setMicMuted] = useState(false);
  const [speakerMuted, setSpeakerMuted] = useState(false);
  const [micStatus, setMicStatus] = useState("");
  const [elapsed, setElapsed] = useState(0);

  const fabRef = useRef(null);
  const nameInputRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const meterRef = useRef(null);
  const connectTimerRef = useRef(null);

  const stateRef = useRef({
    agentState: "connecting",
    micMuted: false,
  });

  useEffect(() => {
    stateRef.current = { agentState, micMuted };
  }, [agentState, micMuted]);

  const stopMedia = useCallback(() => {
    clearTimeout(connectTimerRef.current);
    meterRef.current?.destroy();
    meterRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  const closeModal = useCallback(() => {
    stopMedia();
    setOpen(false);
    setStage("form");
    setAgentState("connecting");
    setElapsed(0);
    setMicMuted(false);
    setMicStatus("");
    fabRef.current?.focus();
  }, [stopMedia]);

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

  // Focus first field when opening form; clean up on Escape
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

  // Cleanup media on unmount
  useEffect(() => () => stopMedia(), [stopMedia]);

  // Call duration timer while on live call screen
  useEffect(() => {
    if (!open || stage !== "call") return;
    setElapsed(0);
    const id = setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => clearInterval(id);
  }, [open, stage]);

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

      const { agentState: curState, micMuted: muted } = stateRef.current;

      // Measure real microphone energy when listening & unmuted
      let targetLevel = 0.08;
      if (curState === "listening") {
        const liveMic = !muted && meterRef.current ? meterRef.current.getLevel() : 0;
        targetLevel = Math.max(0.14, liveMic * 1.15);
      } else if (curState === "speaking") {
        // Organic speaking cadence envelope for frontend preview / playback
        const syllable =
          0.45 +
          0.3 * Math.sin(t * 6.4) +
          0.2 * Math.sin(t * 11.7 + 1.2) +
          0.12 * Math.cos(t * 17.3);
        targetLevel = Math.max(0.25, Math.min(1, syllable));
      } else if (curState === "thinking") {
        targetLevel = 0.24 + 0.08 * Math.sin(t * 3.5);
      } else {
        targetLevel = 0.14 + 0.05 * Math.sin(t * 2.4);
      }

      smoothedLevel += (targetLevel - smoothedLevel) * 0.16;
      speakMix += ((curState === "speaking" ? 1 : 0) - speakMix) * 0.1;
      listenMix += ((curState === "listening" ? 1 : 0) - listenMix) * 0.1;
      thinkMix += ((curState === "thinking" ? 1 : 0) - thinkMix) * 0.1;

      ctx.clearRect(0, 0, w, h);

      // 1. Listening state: expanding concentric ripple rings reacting to mic amplitude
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

      // 2. Thinking state: rotating luminous orbital arc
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

      // 3. Radial audio equalizer bars around the circular AI agent orb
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

        const rCol = Math.round(36 * (1 - listenMix) + 0 * listenMix);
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

  const startVoicePreview = async (e) => {
    e.preventDefault();
    const { visitor, error } = validateCallVisitor(name, phone, dialCode);
    if (error) {
      setFormError(error);
      return;
    }

    setFormError("");
    saveVisitor(visitor);
    setVisitorName(visitor.name);
    setStage("call");
    setAgentState("connecting");
    setMicMuted(false);
    setMicStatus("");

    // Request browser microphone so the listening orb reacts to real user voice
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        streamRef.current = stream;
        meterRef.current = createMicAudioMeter(stream);
      } catch {
        setMicStatus(
          "Microphone access was not granted — showing visual preview mode.",
        );
      }
    }

    connectTimerRef.current = setTimeout(() => {
      setAgentState("listening");
    }, 900);
  };

  const toggleMic = () => {
    const nextMuted = !micMuted;
    setMicMuted(nextMuted);
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = !nextMuted;
      });
    }
  };

  const backToForm = () => {
    stopMedia();
    setStage("form");
    setAgentState("connecting");
    setMicMuted(false);
    setMicStatus("");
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
                {stage === "call" && (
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

            {stage === "form" ? (
              <form
                className="vcall-form"
                onSubmit={startVoicePreview}
                noValidate
              >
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
                  <p className="vcall-caption">
                    {micStatus ||
                      (agentState === "listening"
                        ? "Speak into your microphone to see live audio response."
                        : agentState === "speaking"
                          ? "Real-time AI speaking waveform active."
                          : agentState === "thinking"
                            ? "Processing your request…"
                            : "Setting up your audio channel…")}
                  </p>
                </div>

                <div
                  className="vcall-preview-states"
                  role="group"
                  aria-label="Preview agent states"
                >
                  {["listening", "thinking", "speaking"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`chip ${agentState === st ? "on" : ""}`}
                      aria-pressed={agentState === st}
                      onClick={() => setAgentState(st)}
                    >
                      {STATE_BADGES[st]}
                    </button>
                  ))}
                </div>

                <div className="vcall-controls">
                  <button
                    type="button"
                    className={`vcall-ctrl ${micMuted ? "muted" : ""}`}
                    aria-pressed={micMuted}
                    aria-label={
                      micMuted ? "Unmute microphone" : "Mute microphone"
                    }
                    onClick={toggleMic}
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
