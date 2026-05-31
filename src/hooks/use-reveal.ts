import { useEffect } from "react";

/**
 * Adds `.in-view` to any element with class `reveal`, `reveal-left`,
 * `reveal-right`, or `reveal-scale` once it enters the viewport.
 */
export function useReveal() {
  useEffect(() => {
    const selectors = ".reveal, .reveal-left, .reveal-right, .reveal-scale";
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selectors));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}
