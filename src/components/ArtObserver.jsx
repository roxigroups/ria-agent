import { useEffect } from "react";

export function ArtObserver() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) =>
        entry.target.classList.toggle("live", entry.isIntersecting),
      );
    });

    const observeNew = () => {
      document.querySelectorAll("svg.art:not([data-w])").forEach((el) => {
        el.setAttribute("data-w", "");
        io.observe(el);
      });
    };

    observeNew();
    const mo = new MutationObserver(observeNew);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
