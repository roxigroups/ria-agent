import { useEffect, useState } from "react";
import { Icon } from "./Icon.jsx";

export function WorkflowLanes({ steps, customer = "Customer" }) {
  const actorNames = {
    customer,
    ria: "RIA",
    team: "Your team",
    system: "Your systems",
  };

  const lanes = ["customer", "ria", "team", "system"].filter((actor) =>
    steps.some((step) => step.actor === actor),
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = steps.length;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (activeIdx < total - 1) {
        setActiveIdx(activeIdx + 1);
      } else {
        setPlaying(false);
      }
    }, 2200);
    return () => clearTimeout(timer);
  }, [playing, activeIdx, total]);

  const points = steps.map((step, idx) => [
    ((idx + 0.5) / total) * 100,
    ((lanes.indexOf(step.actor) + 0.5) / lanes.length) * 100,
  ]);

  const polylineFor = (count) =>
    points
      .slice(0, count)
      .map((pt) => pt.join(","))
      .join(" ");

  const active = steps[activeIdx];

  return (
    <div className="lanes">
      <div
        className="lanes-grid"
        style={{ gridTemplateRows: `repeat(${lanes.length}, 92px)` }}
      >
        {lanes.map((actor, idx) => (
          <div
            key={actor}
            className={`lane l-${actor}`}
            style={{ gridRow: idx + 1 }}
          >
            {actorNames[actor]}
          </div>
        ))}

        <div
          className="lanes-plot"
          style={{ gridRow: `1 / span ${lanes.length}` }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline points={polylineFor(total)} className="ln" />
            <polyline points={polylineFor(activeIdx + 1)} className="ln done" />
          </svg>
          <ol>
            {steps.map((step, idx) => (
              <li
                key={step.title}
                style={{
                  left: `${points[idx][0]}%`,
                  top: `${points[idx][1]}%`,
                  width: `${100 / total}%`,
                }}
              >
                <button
                  type="button"
                  className={`${
                    idx === activeIdx ? "on" : idx < activeIdx ? "past" : ""
                  } a-${step.actor}`}
                  aria-pressed={idx === activeIdx}
                  onClick={() => {
                    setActiveIdx(idx);
                    setPlaying(false);
                  }}
                >
                  {idx + 1}. {step.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="lanes-detail">
        <div>
          <button
            type="button"
            className="btn line sm"
            onClick={() => {
              if (playing) {
                setPlaying(false);
                return;
              }
              if (activeIdx === total - 1) setActiveIdx(0);
              setPlaying(true);
            }}
          >
            <Icon name={playing ? "pause" : "play"} size={18} />
            {playing ? "Pause" : "Play the workflow"}
          </button>
        </div>
        <p aria-live={playing ? "off" : "polite"}>
          <strong>{active.title}.</strong> {active.detail}
        </p>
        <p className="rec">
          <b>Recorded</b>
          {active.record}
        </p>
      </div>

      <ol className="lanes-list">
        {steps.map((step, idx) => (
          <li key={step.title} className={`a-${step.actor}`}>
            <span className="num">{idx + 1}</span>
            <div>
              <strong>{step.title}</strong>
              <em>{actorNames[step.actor]}</em>
              <p>{step.detail}</p>
              <p className="rec">
                <b>Recorded</b>
                {step.record}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
