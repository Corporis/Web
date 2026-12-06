/** MDX `pre` (Figma 30:284): a header with the language or the file path
 *  (```rust title="crates/…/embed.rs"), a Copy button, then the block.
 *  Rspress's Shiki gives the <pre> its `title` and `lang`. */
import { useEffect, useRef, useState, type ComponentProps } from "react";
import s from "./CodeBlock.module.css";

const RESET_MS = 1600;

type Props = ComponentProps<"pre"> & { lang?: string };

export default function CodeBlock({ title, lang, ...rest }: Props) {
  const pre = useRef<HTMLPreElement>(null);
  const [label, setLabel] = useState("Copy");
  useEffect(() => {
    if (label === "Copy") return;
    const timer = setTimeout(() => setLabel("Copy"), RESET_MS);
    return () => clearTimeout(timer);
  }, [label]);

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText((pre.current?.innerText ?? "").replace(/\n$/, ""));
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
  };

  return (
    <figure className={s.code}>
      <figcaption className={s.head}>
        <span className={s.label}>{title || lang || ""}</span>
        <button type="button" className={s.copy} aria-label="Copy code" onClick={() => void copy()}>{label}</button>
      </figcaption>
      <pre ref={pre} {...rest} data-language={lang} />
    </figure>
  );
}
