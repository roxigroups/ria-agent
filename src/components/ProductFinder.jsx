import { useState } from "react";
import {
  FINDER_QUESTIONS,
  getProductBySlug,
  getProductPath,
  scoreProductFinder,
} from "../data/products.js";
import { trackEvent } from "../utils/analytics.js";
import { Link } from "../utils/router.jsx";
import { Icon, iconForSlug } from "./Icon.jsx";

export function ProductFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const question = FINDER_QUESTIONS[step];
  const recommendedSlugs =
    step >= FINDER_QUESTIONS.length ? scoreProductFinder(answers) : [];

  return (
    <div className="finder">
      <div className="f-track" aria-hidden="true">
        {FINDER_QUESTIONS.map((q, idx) => (
          <span
            key={q.id}
            className={idx < step ? "ok" : idx === step ? "now" : ""}
          />
        ))}
      </div>

      {question ? (
        <fieldset key={question.id}>
          <legend>{question.title}</legend>
          <div className="f-opts">
            {question.choices.map((choice) => (
              <button
                key={choice.label}
                type="button"
                aria-pressed={answers[question.id] === choice.label}
                onClick={() => {
                  const nextAnswers = {
                    ...answers,
                    [question.id]: choice.label,
                  };
                  setAnswers(nextAnswers);
                  setStep(step + 1);
                  if (step + 1 === FINDER_QUESTIONS.length) {
                    trackEvent("finder_complete", {
                      product: scoreProductFinder(nextAnswers)[0] ?? "",
                    });
                  }
                }}
              >
                {choice.label}
              </button>
            ))}
          </div>
          <p className="f-meta">
            Question {step + 1} of {FINDER_QUESTIONS.length}
            {step > 0 && (
              <button
                type="button"
                className="text"
                onClick={() => setStep(step - 1)}
              >
                Back
              </button>
            )}
          </p>
        </fieldset>
      ) : (
        <div className="f-res" role="status">
          <h3>
            {recommendedSlugs.length > 1
              ? "We would start with these"
              : "We would start here"}
          </h3>
          <ul>
            {recommendedSlugs.map((slug) => {
              const product = getProductBySlug(slug);
              return (
                <li key={slug}>
                  <Link href={getProductPath(slug)}>
                    <span className="pico">
                      <Icon name={iconForSlug(slug)} size={26} />
                    </span>
                    <span>
                      <strong>{product.name}</strong>
                      <span>{product.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="f-meta">
            Based on your four answers.
            <button
              type="button"
              className="text"
              onClick={() => {
                setAnswers({});
                setStep(0);
              }}
            >
              Start again
            </button>
          </p>
        </div>
      )}
    </div>
  );
}
