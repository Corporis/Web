/** "On this page" (Figma 30:315): the article's h2/h3, with the one being
 *  read marked by a bar in the product's accent. Hidden below 1200px. */
import { useEffect, useState } from "react";
import { cx } from "../../cx";
import s from "./Toc.module.css";

export interface Heading { id: string; text: string; depth: number; }

/** A heading is "being read" once it passes this line below the bar. */
const READ_LINE = 120;

function useReading(ids: string[]): number {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    let queued = false;
    const mark = (): void => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      let at = 0;
      targets.forEach((target, i) => {
        if (target.getBoundingClientRect().top <= READ_LINE) at = i;
      });
      setCurrent(atEnd ? targets.length - 1 : at);
    };
    const onScroll = (): void => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; mark(); });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("hashchange", mark);
    mark();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("hashchange", mark);
    };
  }, [ids.join(" ")]);
  return current;
}

export default function Toc({ headings }: { headings: Heading[] }) {
  const items = headings.filter((h) => h.depth === 2 || h.depth === 3);
  const current = useReading(items.map((h) => h.id));
  if (items.length === 0) return null;
  return (
    <nav className={s.toc} aria-label="On this page">
      <p className={s.title}>On this page</p>
      <ul className={s.list}>
        {items.map((h, i) => (
          <li key={h.id} className={cx(h.depth === 3 && s.sub)}>
            <a className={s.link} href={`#${h.id}`} aria-current={i === current ? "location" : undefined}>{h.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
