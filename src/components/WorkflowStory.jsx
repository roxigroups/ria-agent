import { useEffect, useRef, useState } from "react";
import { WORKFLOW_STEPS } from "../data/site.js";

const SAMPLE_RECORD = [
  ["Source", "overdue-invoices.xlsx"],
  ["Purpose", "Payment reminder"],
  ["Rules", "Telugu, 9 am to 7 pm"],
  ["Call", "Connected with the owner"],
  ["Promise", "₹18,400 on Friday"],
  ["Report", "One promise to check"],
];

export function WorkflowStory() {
  const [activeStep, setActiveStep] = useState(0);
  const listRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const items = [...(listRef.current?.children ?? [])];
      const threshold = innerHeight * 0.55;
      let current = 0;
      items.forEach((item, idx) => {
        if (item.getBoundingClientRect().top < threshold) {
          current = idx;
        }
      });
      setActiveStep(current);
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="story">
      <div className="story-pin">
        <div className="record glow">
          <p>One call record, step by step</p>
          <dl>
            {SAMPLE_RECORD.map(([label, val], idx) => (
              <div
                key={label}
                className={
                  idx < activeStep ? "in" : idx === activeStep ? "in now" : ""
                }
              >
                <dt>{label}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
          <div className="bar">
            <i
              style={{
                width: `${((activeStep + 1) / SAMPLE_RECORD.length) * 100}%`,
              }}
            />
          </div>
          <p className="note">Example record</p>
        </div>
      </div>

      <ol ref={listRef}>
        {WORKFLOW_STEPS.map((step, idx) => (
          <li key={step.title} className={idx === activeStep ? "now" : ""}>
            <span className="num">{idx + 1}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
