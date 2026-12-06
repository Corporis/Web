/** The docs bar's search field (Figma 30:213) and the dialog it opens. Full
 *  text comes from Rspress's own search index, loaded the first time the
 *  dialog opens and narrowed to this docs section (its root path). */
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { removeBase, withBase } from "@rspress/core/runtime";
import { useFullTextSearch } from "@rspress/core/theme-original";
import type { DocsConfig } from "./config";
import s from "./Search.module.css";

interface Hit { url: string; title: string; detail: ReactNode; }

type Matcher = NonNullable<ReturnType<typeof useFullTextSearch>["search"]>;
type Match = Awaited<ReturnType<Matcher>>[number];

const MAX_RESULTS = 8;
const DEBOUNCE_MS = 120;
const RESULTS_ID = "docs-search-results";

/** Marks the matched ranges of `text` (Rspress gives start and length). */
function highlight(text: string, ranges: { start: number; length: number }[]): ReactNode {
  const out: ReactNode[] = [];
  let at = 0;
  for (const { start, length } of [...ranges].sort((a, b) => a.start - b.start)) {
    if (start < at || start >= text.length) continue;
    out.push(text.slice(at, start), <mark key={start}>{text.slice(start, start + length)}</mark>);
    at = start + length;
  }
  out.push(text.slice(at));
  return out;
}

function toHits(groups: Match[], root: string): Hit[] {
  const seen = new Set<string>();
  const hits: Hit[] = [];
  for (const group of groups) {
    if (group.renderType !== "default") continue;
    for (const item of group.result as { type: string; title: string; header: string; link: string; statement?: string; highlightInfoList: { start: number; length: number }[] }[]) {
      const path = removeBase(item.link);
      if (!path.startsWith(root) || seen.has(path)) continue;
      seen.add(path);
      // A heading hit names the page, then the heading ("tmux > Attach");
      // a hit on the page title itself needs no second line.
      const header = item.header === item.title ? ""
        : item.header.startsWith(`${item.title} > `) ? item.header.slice(item.title.length + 3) : item.header;
      const detail = item.type === "content" && item.statement
        ? highlight(item.statement, item.highlightInfoList)
        : header;
      hits.push({ url: withBase(path), title: item.title, detail });
    }
  }
  return hits.slice(0, MAX_RESULTS);
}

/** Mounted once the dialog first opens, so the index loads only then. */
function Engine({ query, root, onHits }: { query: string; root: string; onHits: (hits: Hit[] | null, query: string) => void }) {
  const { initialized, search } = useFullTextSearch();
  // `search` is a fresh function every render; the effect reads the latest.
  const latest = useRef(search);
  latest.current = search;
  useEffect(() => {
    const q = query.trim();
    const search = latest.current;
    if (q === "") return onHits([], q);
    if (!initialized || !search) return onHits(null, q);
    let live = true;
    const timer = setTimeout(() => {
      void search(q, MAX_RESULTS * 2).then((groups) => {
        if (live) onHits(toHits(groups, root), q);
      });
    }, DEBOUNCE_MS);
    return () => { live = false; clearTimeout(timer); };
  }, [query, initialized, root, onHits]);
  return null;
}

export default function Search({ config }: { config: DocsConfig }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [started, setStarted] = useState(false);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [note, setNote] = useState("");
  const [active, setActive] = useState(-1);

  const open = useCallback((): void => {
    const d = dialog.current;
    if (!d || d.open) return;
    d.showModal();
    input.current?.select();
    setStarted(true);
  }, []);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const onHits = useCallback((found: Hit[] | null, q: string): void => {
    if (found === null) {
      setHits([]);
      setNote("Loading the index…");
      return;
    }
    setHits(found);
    setNote(q !== "" && found.length === 0 ? `Nothing matches “${q}”.` : "");
    setActive(found.length > 0 ? 0 : -1);
  }, []);

  useEffect(() => {
    list.current?.querySelectorAll("a")[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (hits.length === 0) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((active + 1) % hits.length); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setActive((active - 1 + hits.length) % hits.length); }
    else if (event.key === "Enter") {
      event.preventDefault();
      const target = hits[Math.max(active, 0)];
      if (target) location.href = target.url;
    }
  };

  return (
    <>
      <button type="button" className={s.field} aria-haspopup="dialog" onClick={open}>
        <span className={s.placeholder}>{config.searchPlaceholder}</span>
        <kbd className={`${s.kbd} ${s.shortcut}`}>⌘K</kbd>
      </button>

      <dialog
        ref={dialog}
        className={s.search}
        aria-label="Search"
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
      >
        {started && <Engine query={query} root={config.root} onHits={onHits} />}
        <form method="dialog" className={s.bar}>
          <input
            ref={input}
            className={s.input}
            type="search"
            name="q"
            placeholder={config.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
            aria-controls={RESULTS_ID}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKey}
          />
          <button className={`${s.esc} ${s.kbd}`} value="close" aria-label="Close search">esc</button>
        </form>
        <ul id={RESULTS_ID} ref={list} className={s.results} role="listbox">
          {hits.map((hit, i) => (
            <li key={hit.url}>
              <a href={hit.url} role="option" aria-selected={i === active}>
                <span className={s.hitTitle}>{hit.title}</span>
                <span className={s.hitDetail}>{hit.detail}</span>
              </a>
            </li>
          ))}
        </ul>
        {note && <p className={s.note}>{note}</p>}
      </dialog>
    </>
  );
}
