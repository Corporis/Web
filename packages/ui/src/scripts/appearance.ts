/** Appearance: dark (default), light or system, kept in localStorage. The
 *  inline head script (`appearanceScript`) applies it before paint; the
 *  footer switch changes it. A page without a stored choice keeps its own
 *  register: homepages are dark, docs light (`data-default-theme`). */
export type Appearance = "dark" | "light" | "system";
export type Theme = "dark" | "light";

export const APPEARANCE_KEY = "corporis.appearance";

const prefersLight = (): boolean => matchMedia("(prefers-color-scheme: light)").matches;

const resolve = (a: Appearance): Theme => (a === "system" ? (prefersLight() ? "light" : "dark") : a);

const isAppearance = (v: string | null): v is Appearance =>
  v === "dark" || v === "light" || v === "system";

/** The choice in effect: the stored one, or the page's own register. */
export function currentAppearance(): Appearance {
  const stored = localStorage.getItem(APPEARANCE_KEY);
  if (isAppearance(stored)) return stored;
  return (document.documentElement.dataset.defaultTheme as Theme | undefined) ?? "dark";
}

export function applyAppearance(a: Appearance): void {
  document.documentElement.dataset.theme = resolve(a);
}

export function storeAppearance(a: Appearance): void {
  localStorage.setItem(APPEARANCE_KEY, a);
  applyAppearance(a);
}

/** Follow the system while "system" is chosen. Returns the unsubscribe. */
export function followSystem(): () => void {
  const query = matchMedia("(prefers-color-scheme: light)");
  const onChange = (): void => {
    if (currentAppearance() === "system") applyAppearance("system");
  };
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** The inline head script: before first paint it sets the page's register
 *  (light under any of `lightRoots`, the docs; dark elsewhere), then the
 *  stored choice, and turns motion on unless reduced motion is asked for. */
export function appearanceScript(lightRoots: readonly string[]): string {
  return `(()=>{const d=document.documentElement;const p=location.pathname;const t=${JSON.stringify(lightRoots)}.some((r)=>p.startsWith(r))?"light":"dark";d.dataset.defaultTheme=t;d.dataset.theme=t;const a=localStorage.getItem(${JSON.stringify(APPEARANCE_KEY)});const light=matchMedia("(prefers-color-scheme: light)").matches;if(a==="light"||a==="dark")d.dataset.theme=a;else if(a==="system")d.dataset.theme=light?"light":"dark";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("motion");})();`;
}
