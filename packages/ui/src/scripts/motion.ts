/** Section reveals, display-line word rises and the hero's scroll
 *  flattening. All of it is skipped under prefers-reduced-motion. Display
 *  renders its words as spans; this only watches them come into view. */
import { useEffect, useState } from "react";

const reduced = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;

function observe(): () => void {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  document.querySelectorAll<HTMLElement>("[data-words], [data-reveal]").forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** [data-tilt]: 20° → 0° over the first ~600px of scroll. */
function tilt(): () => void {
  const els = [...document.querySelectorAll<HTMLElement>("[data-tilt]")];
  if (!els.length) return () => {};
  let frame = 0;
  const update = (): void => {
    frame = 0;
    const t = Math.min(1, window.scrollY / 600);
    const deg = 20 * (1 - t);
    for (const el of els) el.style.setProperty("--tilt", `${deg}deg`);
  };
  const onScroll = (): void => { frame ||= requestAnimationFrame(update); };
  update();
  addEventListener("scroll", onScroll, { passive: true });
  return () => {
    removeEventListener("scroll", onScroll);
    cancelAnimationFrame(frame);
  };
}

/** Wire the page's motion once it is on screen (Base layout). */
export function useMotion(): void {
  useEffect(() => {
    if (reduced()) {
      document.documentElement.classList.remove("motion");
      return;
    }
    const stopObserving = observe();
    const stopTilt = tilt();
    return () => {
      stopObserving();
      stopTilt();
    };
  }, []);
}

/** True once the page has scrolled past `offset` (the nav's backdrop). */
export function useScrolled(offset: number): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const update = (): void => setPast(window.scrollY > offset);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [offset]);
  return past;
}
