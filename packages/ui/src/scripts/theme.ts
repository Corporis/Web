/** Appearance: dark (default), light or system, kept in localStorage. The
 *  inline head script applies it before paint; this wires the footer switch. */
type Appearance = "dark" | "light" | "system";
const KEY = "corporis.appearance";

const resolve = (a: Appearance): "dark" | "light" =>
  a === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : a;

function apply(a: Appearance): void {
  document.documentElement.dataset.theme = resolve(a);
  document.querySelectorAll<HTMLButtonElement>("[data-appearance]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.appearance === a));
  });
}

// A page without a stored choice keeps its own register (docs are light).
const pageDefault = (document.documentElement.dataset.defaultTheme as Appearance | undefined) ?? "dark";
const stored = (localStorage.getItem(KEY) as Appearance | null) ?? pageDefault;
apply(stored);
document.querySelectorAll<HTMLButtonElement>("[data-appearance]").forEach((b) => {
  b.addEventListener("click", () => {
    const a = b.dataset.appearance as Appearance;
    localStorage.setItem(KEY, a);
    apply(a);
  });
});
matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
  if ((localStorage.getItem(KEY) ?? pageDefault) === "system") apply("system");
});
