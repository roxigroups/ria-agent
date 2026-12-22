import { useEffect, useRef, useState } from "react";
import { resizeCanvasToDisplay, useCanvasLoop } from "../utils/canvas.js";
import { Icon, iconForSlug } from "./Icon.jsx";

export function VoiceSamplePlayer({ list }) {
  const [tabIdx, setTabIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [withSound, setWithSound] = useState(false);

  const product = list[tabIdx];
  const lines = product.conversation.lines;
  const completed = lineIdx >= lines.length;

  const animStateRef = useRef({ v: 0.12, ria: true });
  const canvasRef = useRef(null);
  const rootRef = useRef(null);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    animStateRef.current = {
      v: playing && !completed ? 1 : 0.16,
      ria:
        lines[Math.max(0, Math.min(lineIdx, lines.length - 1))]?.[0] === "RIA",
    };

    if (!playing) return;
    if (lineIdx >= lines.length) {
      setPlaying(false);
      return;
    }
    if (lineIdx < 0) {
      setLineIdx(0);
      return;
    }

    const utteranceText = lines[lineIdx][1];
    let advanced = false;
    const advance = () => {
      if (!advanced) {
        advanced = true;
        setLineIdx((prev) => prev + 1);
      }
    };

    let timer = setTimeout(
      advance,
      withSound
        ? 2500 + utteranceText.length * 110
        : 900 + utteranceText.length * 42,
    );

    if (withSound && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(utteranceText);
      utter.lang = "en-IN";
      utter.pitch = lines[lineIdx][0] === "RIA" ? 1.15 : 0.8;
      utter.onend = () => setTimeout(advance, 260);
      utter.onerror = () => {
        clearTimeout(timer);
        timer = setTimeout(advance, 900 + utteranceText.length * 42);
      };
      window.speechSynthesis.speak(utter);
    }

    return () => {
      advanced = true;
      clearTimeout(timer);
      stopSpeech();
    };
  }, [playing, lineIdx, withSound, tabIdx, lines, completed]);

  const listEl = rootRef.current?.querySelector("ol");

  useEffect(() => {
    const activeItem = listEl?.children[lineIdx];
    if (listEl && activeItem) {
      listEl.scrollTo({
        top:
          activeItem.offsetTop -
          listEl.clientHeight / 2 +
          activeItem.clientHeight / 2,
        behavior: "smooth",
      });
    }
  }, [lineIdx, listEl]);

  useCanvasLoop(rootRef, () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let level = 0.1;
    let speakerMix = 0;

    return (t) => {
      const dpr = resizeCanvasToDisplay(canvas);
      const w = canvas.width;
      const h = canvas.height;
      const radius = Math.min(w, h) * 0.29;

      level += (animStateRef.current.v - level) * 0.07;
      speakerMix += ((animStateRef.current.ria ? 0 : 1) - speakerMix) * 0.08;

      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.lineCap = "round";

      const bars = 108;
      for (let i = 0; i < bars; i++) {
        const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const amp = Math.abs(
          Math.sin(i * 0.37 + t * 3.1) * Math.sin(i * 0.13 - t * 2.3) +
            0.35 * Math.sin(i * 0.9 + t * 7),
        );
        const len = (0.05 + amp * 0.42 * level) * radius;
        ctx.strokeStyle = `rgba(${Math.round(40 + 150 * speakerMix)},${Math.round(
          130 + 60 * Math.sin(angle) - 10 * speakerMix,
        )},255,${0.35 + 0.65 * level * amp + 0.15})`;
        ctx.lineWidth = 2.6 * dpr;
        ctx.beginPath();
        ctx.moveTo(
          Math.cos(angle) * radius * 1.12,
          Math.sin(angle) * radius * 1.12,
        );
        ctx.lineTo(
          Math.cos(angle) * (radius * 1.12 + len),
          Math.sin(angle) * (radius * 1.12 + len),
        );
        ctx.stroke();
      }

      ctx.restore();
    };
  });

  const selectTab = (idx) => {
    stopSpeech();
    setTabIdx(idx);
    setLineIdx(-1);
    setPlaying(false);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (lineIdx < 0 || completed) {
      setLineIdx(0);
    }
    setPlaying(true);
  };

  return (
    <div className="talk" ref={rootRef}>
      {list.length > 1 && (
        <div className="talk-tabs" role="group" aria-label="Choose a product">
          {list.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={idx === tabIdx}
              onClick={() => selectTab(idx)}
            >
              <Icon name={iconForSlug(item.slug)} size={20} />
              {item.short}
            </button>
          ))}
        </div>
      )}

      <div className="talk-in glow">
        <div className="talk-orb">
          <canvas ref={canvasRef} aria-hidden="true" />
          <button
            type="button"
            onClick={togglePlay}
            aria-label={
              playing
                ? "Pause the sample call"
                : completed
                  ? "Play the sample call again"
                  : "Play the sample call"
            }
          >
            <Icon name={playing ? "pause" : "play"} size={34} />
          </button>
          <p>
            {playing
              ? lines[lineIdx]?.[0] === "RIA"
                ? "RIA is speaking"
                : `${lines[Math.max(0, lineIdx)]?.[0]} is speaking`
              : completed
                ? "Call complete"
                : "Play the sample call"}
          </p>
          <label className="talk-sound">
            <input
              type="checkbox"
              checked={withSound}
              onChange={(e) => {
                stopSpeech();
                setWithSound(e.target.checked);
              }}
            />
            With sound
          </label>
        </div>

        <div className="talk-log">
          <h3>{product.conversation.title}</h3>
          <ol tabIndex={0} aria-label="Conversation">
            {lines.map(([speaker, text], idx) => (
              <li
                key={idx}
                className={`${speaker === "RIA" ? "ria" : ""} ${
                  idx === lineIdx && playing ? "now" : ""
                } ${lineIdx >= 0 && idx > lineIdx ? "next" : ""}`}
              >
                <b>{speaker}</b>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="talk-rec">
          <h3>What RIA records</h3>
          <dl>
            {product.conversation.record.map(([label, val], idx) => (
              <div
                key={label}
                className={
                  lineIdx >= 0 &&
                  !completed &&
                  idx / product.conversation.record.length >=
                    lineIdx / lines.length
                    ? "wait"
                    : ""
                }
              >
                <dt>{label}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="note">
        Sample conversation with example names and figures. It is not a
        recording of a customer. Sound uses your browser’s voice, not RIA’s.
      </p>
    </div>
  );
}
