/** Docs and SDK pages on both sites (Figma 30:207, 30:329): Register B, light
 *  by default. A docs bar, the section sidebar, a 760px article and "On this
 *  page". Everything per-site comes from a DocsConfig (sidebar, labels,
 *  links); the accent follows the product. */
import { useEffect, useState, type ReactNode } from "react";
import Base from "./Base";
import ProductMark from "../components/ProductMark";
import Search from "../components/docs/Search";
import Toc, { type Heading } from "../components/docs/Toc";
import Pager from "../components/docs/Pager";
import { locate, type DocsConfig } from "../components/docs/config";
import { cx } from "../cx";
import { family, href } from "../family";
import s from "./Docs.module.css";

interface Props {
  config: DocsConfig;
  path: string;
  title: string;
  lead: string;
  headings?: Heading[];
  children: ReactNode;
}

const DESKTOP = "(min-width: 901px)";

/** The narrow screen's section menu: open until Escape or a wide screen. */
function useMenu(): [boolean, (open: boolean) => void] {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => { if (event.key === "Escape") setOpen(false); };
    const wide = matchMedia(DESKTOP);
    const onWide = (): void => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, []);
  return [open, setOpen];
}

export default function Docs({ config, path, title, lead, headings = [], children }: Props) {
  const place = locate(config, path);
  const name = family[config.product].name;
  const [menuOpen, setMenuOpen] = useMenu();

  return (
    <Base product={config.product} title={`${title} — ${name} ${config.label}`} description={lead} path={path} chrome={false} theme="light">
      <div className={s.docs} data-product={config.product} data-menu-open={menuOpen ? "" : undefined}>
        <header className={s.bar}>
          <a className={s.brand} href={href(config.product, config.root)} aria-label={`${name} ${config.label}`}>
            <ProductMark product={config.product} size={22} className={s.mark} />
            <span className={s.label}>{config.label}</span>
          </a>
          <div className={s.search}><Search config={config} /></div>
          <nav className={s.links} aria-label="Site">
            <a href={href(config.product)}>Home</a>
            <a href={config.changelog}>Changelog</a>
            <a href={family[config.product].repo}>GitHub</a>
          </nav>
          <button
            type="button"
            className={s.menu}
            aria-expanded={menuOpen}
            aria-controls="docs-sidebar"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="sr-only">Sections</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className={s.body}>
          <aside className={s.sidebar} id="docs-sidebar">
            <nav className={s.sections} aria-label={`${name} ${config.label}`}>
              {config.sections.map((section) => (
                <div key={section.title} className={s.group}>
                  <p className={s.groupTitle}>{section.title}</p>
                  <ul>
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={href(config.product, item.href)}
                          className={cx(s.item, item.mono && s.mono)}
                          aria-current={item === place.item ? "page" : undefined}
                        >{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          <main className={s.article}>
            <article>
              <p className={s.crumbs}>
                <a href={href(config.product, config.root)}>{config.label}</a>
                {place.section && <><span aria-hidden="true">/</span><span>{place.section.title}</span></>}
              </p>
              <h1 className={s.title}>{title}</h1>
              <p className={s.lead}>{lead}</p>
              <div className={s.prose}>{children}</div>
            </article>
            <Pager prev={place.prev} next={place.next} />
          </main>

          <div className={s.aside}>
            <div className={s.asideInner}><Toc headings={headings} /></div>
          </div>
        </div>
      </div>
    </Base>
  );
}
