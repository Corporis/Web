/** Developer-register code card (Figma 27:284 · 29:383): file tabs over
 *  Shiki-highlighted code; the first tab shows, clicking or arrowing to a tab
 *  switches. Each tab's code is an MDX file holding one fenced block, so it
 *  is highlighted at build time; the shared Shiki config (config.ts) gives
 *  every token a `--shiki-code-light` / `--shiki-code-dark` colour from the
 *  design's GitHub-light palette and its GitHub-dark counterpart. */
import { useId, useRef, useState, type ComponentProps, type ComponentType, type KeyboardEvent } from "react";
import { cx } from "../cx";
import { nextTab } from "../scripts/tabs";
import s from "./CodeWindow.module.css";

export interface CodeTab {
  label: string;
  /** An MDX module's default export: one fenced code block. */
  code: ComponentType<{ components?: Record<string, ComponentType<any>> }>;
}

interface Props {
  tabs: CodeTab[];
  className?: string;
}

/** Shiki's <pre>, without the title and lang attributes Rspress adds. */
function Pre({ title: _title, lang: _lang, ...rest }: ComponentProps<"pre"> & { lang?: string }) {
  return <pre {...rest} />;
}
const components = { pre: Pre };

export default function CodeWindow({ tabs, className }: Props) {
  const id = useId();
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (event: KeyboardEvent, i: number): void => {
    const next = nextTab(event.key, i, tabs.length);
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className={cx(s.window, className)}>
      <div className={s.tabs} role="tablist" aria-label="Files">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => { buttons.current[i] = el; }}
            type="button"
            role="tab"
            className={s.tab}
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >{t.label}</button>
        ))}
      </div>
      {tabs.map(({ label, code: Code }, i) => (
        <div key={label} className={s.panel} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active}>
          <Code components={components} />
        </div>
      ))}
    </div>
  );
}
