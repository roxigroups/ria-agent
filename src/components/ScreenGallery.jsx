import { useEffect, useRef, useState } from "react";
import { trackEvent } from "../utils/analytics.js";
import { screenImageUrl } from "../utils/assets.js";
import { prefersReducedMotion } from "../utils/canvas.js";
import { Icon } from "./Icon.jsx";

const DEFAULT_NOTE =
  "Interface design with sample data. Names, amounts and results are examples, and screens may differ in your account.";

export function ScreenImage({ screen, eager = false }) {
  return (
    <img
      src={screenImageUrl(screen)}
      sizes="(max-width: 800px) 92vw, 900px"
      width={1440}
      height={900}
      alt={`${screen.title}: ${screen.caption}`}
      loading={eager ? "eager" : "lazy"}
    />
  );
}

export function ScreenGallery({ screens, note = DEFAULT_NOTE }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const railRef = useRef(null);
  const dialogRef = useRef(null);
  const scrollTimerRef = useRef(undefined);

  const active = screens[activeIdx];

  const goTo = (idx) => {
    const nextIdx = (idx + screens.length) % screens.length;
    setActiveIdx(nextIdx);
    const rail = railRef.current;
    rail?.scrollTo({
      left: nextIdx * rail.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => () => clearTimeout(scrollTimerRef.current), []);

  return (
    <div
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(activeIdx + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(activeIdx - 1);
        }
      }}
    >
      <div className="g-menu" role="group" aria-label="Choose a screen">
        {screens.map((screen, idx) => (
          <button
            key={screen.id}
            type="button"
            aria-pressed={idx === activeIdx}
            onClick={() => goTo(idx)}
          >
            {screen.title}
          </button>
        ))}
      </div>

      <div className="g-main">
        <div
          className="g-rail"
          ref={railRef}
          tabIndex={0}
          aria-label="Product screens"
          onScroll={(e) => {
            const rail = e.currentTarget;
            clearTimeout(scrollTimerRef.current);
            scrollTimerRef.current = setTimeout(() => {
              setActiveIdx(Math.round(rail.scrollLeft / rail.clientWidth));
            }, 120);
          }}
        >
          {screens.map((screen, idx) => (
            <figure key={screen.id} aria-hidden={idx !== activeIdx}>
              <ScreenImage screen={screen} />
            </figure>
          ))}
        </div>

        <div className="g-bar">
          <p aria-live="polite">
            <strong>{active.title}</strong> {active.caption}
          </p>
          <div>
            <button
              type="button"
              className="ib"
              aria-label="Previous screen"
              onClick={() => goTo(activeIdx - 1)}
            >
              <Icon name="left" />
            </button>
            <button
              type="button"
              className="ib"
              aria-label="Next screen"
              onClick={() => goTo(activeIdx + 1)}
            >
              <Icon name="right" />
            </button>
            <button
              type="button"
              className="ib"
              aria-label="Enlarge screen"
              onClick={() => {
                setZoomed(false);
                dialogRef.current?.showModal();
                trackEvent("screen_zoom", { screen: active.id });
              }}
            >
              <Icon name="zoom" />
            </button>
          </div>
        </div>

        <p className="note">{note}</p>
      </div>

      <dialog
        ref={dialogRef}
        className="zoom"
        aria-label={active.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            e.currentTarget.close();
          }
        }}
      >
        <div className="zoom-bar">
          <strong>{active.title}</strong>
          <button
            type="button"
            className="btn line sm"
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? "Fit to screen" : "Zoom in"}
          </button>
          <button
            type="button"
            className="ib"
            aria-label="Previous screen"
            onClick={() => goTo(activeIdx - 1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className="ib"
            aria-label="Next screen"
            onClick={() => goTo(activeIdx + 1)}
          >
            <Icon name="right" />
          </button>
          <button
            type="button"
            className="ib"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className={`zoom-in ${zoomed ? "big" : ""}`}>
          <img
            src={screenImageUrl(active)}
            alt={active.caption}
            width={1440}
            height={900}
            loading="lazy"
          />
        </div>
      </dialog>
    </div>
  );
}
