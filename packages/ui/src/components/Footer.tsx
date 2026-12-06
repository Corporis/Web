/** Identical on both sites (Figma 02 · Footer): the family, both products'
 *  links and source. The appearance switch lives here, not in the nav. */
import { useEffect, useState } from "react";
import ProductMark from "./ProductMark";
import { family, href } from "../family";
import { currentAppearance, followSystem, storeAppearance, type Appearance } from "../scripts/appearance";
import s from "./Footer.module.css";

const columns = [
  {
    title: "Nervi",
    links: [
      { label: "Overview", href: href("nervi") },
      { label: "Docs", href: href("nervi", "/docs/") },
      { label: "Ingest protocol", href: href("nervi", "/docs/ingest-api/") },
      { label: "Changelog", href: `${family.nervi.repo}/blob/HEAD/CHANGELOG.md` },
    ],
  },
  {
    title: "Cordis",
    links: [
      { label: "Overview", href: href("cordis") },
      { label: "SDK", href: href("cordis", "/sdk/") },
      { label: "Plugins", href: href("cordis", "/docs/web-plugins/") },
      { label: "Decisions", href: `${family.cordis.repo}/blob/HEAD/PRODUCT.md` },
    ],
  },
  {
    title: "Source",
    links: [
      { label: "Nervi on GitHub", href: family.nervi.repo },
      { label: "Cordis on GitHub", href: family.cordis.repo },
      { label: "MIT License", href: `${family.nervi.repo}/blob/HEAD/LICENSE` },
      { label: "Security", href: `${family.nervi.repo}/security` },
    ],
  },
];

const choices: { value: Appearance; label: string }[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
];

export default function Footer() {
  // Unknown until the page is in a browser: the server renders no choice.
  const [appearance, setAppearance] = useState<Appearance | null>(null);
  useEffect(() => {
    setAppearance(currentAppearance());
    return followSystem();
  }, []);
  const choose = (a: Appearance): void => {
    storeAppearance(a);
    setAppearance(a);
  };

  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={s.top}>
          <div className={s.brand}>
            <div className={s.marks}>
              <ProductMark product="nervi" href={href("nervi")} />
              <ProductMark product="cordis" href={href("cordis")} />
            </div>
            <p className={`t-body-s ${s.tagline}`}>Native tools for work that runs elsewhere.</p>
          </div>
          <div className={s.columns}>
            {columns.map((c) => (
              <div key={c.title} className={s.column}>
                <p className={`t-eyebrow ${s.title}`}>{c.title}</p>
                {c.links.map((l) => <a key={l.label} className="t-body-s" href={l.href}>{l.label}</a>)}
              </div>
            ))}
          </div>
        </div>
        <div className={s.bottom}>
          <p className="t-body-s">MIT licensed. Built in the open.</p>
          <div className={`t-eyebrow ${s.appearance}`} role="group" aria-label="Appearance">
            {choices.map((c, i) => (
              <span key={c.value} className={s.choice}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <button
                  type="button"
                  aria-pressed={appearance === null ? undefined : appearance === c.value}
                  onClick={() => choose(c.value)}
                >{c.label}</button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
