/** Section reveals, display-line word stagger and the hero's scroll
 *  flattening. All of it is skipped under prefers-reduced-motion. */

const WORD_MS = 700;

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Split a display line into words that rise one after another with 60% overlap. */
function splitWords(el: HTMLElement): void {
  const step = WORD_MS * 0.4; // each word starts when the previous is 40% in
  let i = 0;
  const walk = (node: Node): void => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const span = document.createElement("span");
          span.className = "word";
          span.textContent = part;
          span.style.transitionDelay = `${Math.round(i++ * step)}ms`;
          frag.append(span);
        }
        child.replaceWith(frag);
      } else if (child instanceof HTMLElement && !child.classList.contains("word")) {
        walk(child);
      }
    }
  };
  walk(el);
}

function observe(): void {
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
  document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
    splitWords(el);
    io.observe(el);
  });
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => io.observe(el));
}

/** [data-tilt]: 20° → 0° over the first ~600px of scroll. */
function tilt(): void {
  const els = [...document.querySelectorAll<HTMLElement>("[data-tilt]")];
  if (!els.length) return;
  let frame = 0;
  const update = (): void => {
    frame = 0;
    const t = Math.min(1, window.scrollY / 600);
    const deg = 20 * (1 - t);
    for (const el of els) el.style.setProperty("--tilt", `${deg}deg`);
  };
  update();
  addEventListener("scroll", () => { frame ||= requestAnimationFrame(update); }, { passive: true });
}

/** The nav gets its backdrop once the page has moved. */
function navBackdrop(): void {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  if (!nav) return;
  const update = (): void => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  addEventListener("scroll", update, { passive: true });
}

navBackdrop();
if (!reduced()) {
  observe();
  tilt();
} else {
  document.documentElement.classList.remove("motion");
}
