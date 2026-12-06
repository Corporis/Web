/** Shiki themes and grammar for the homepage code windows (CodeWindow): the
 *  design's palette (GitHub light, with its own blue keys and green strings)
 *  and GitHub dark's matching hues for the dark appearance. */
import type { UserConfig } from "@rspress/core";

type ShikiOptions = NonNullable<NonNullable<UserConfig["markdown"]>["shiki"]>;
/** The multi-theme form of the options (`themes`, not `theme`). */
export type ShikiThemes = Extract<ShikiOptions, { themes?: unknown }>;
type ThemeInput = NonNullable<ShikiThemes["themes"]>[string];
type LangInput = NonNullable<ShikiOptions["langs"]>[number];

interface Palette { bg: string; ink: string; comment: string; keyword: string; type: string; string: string; key: string; }

const light: Palette = { bg: "#ffffff", ink: "#24292f", comment: "#8a8f98", keyword: "#cf222e", type: "#8250df", string: "#1a7f37", key: "#2a5bd7" };
const dark: Palette = { bg: "#0d1117", ink: "#e6edf3", comment: "#8b949e", keyword: "#ff7b72", type: "#d2a8ff", string: "#7ee787", key: "#79c0ff" };

const themeOf = (name: string, kind: "light" | "dark", p: Palette) => ({
  name,
  type: kind,
  colors: { "editor.background": p.bg, "editor.foreground": p.ink },
  tokenColors: [
    { settings: { foreground: p.ink } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: p.comment } },
    { scope: ["keyword", "storage", "constant.other.option"], settings: { foreground: p.keyword } },
    { scope: ["keyword.operator"], settings: { foreground: p.ink } },
    {
      scope: [
        "entity.name.type",
        "entity.name.namespace",
        "entity.name.command",
        "entity.name.section",
        "support.type",
        "punctuation.definition.string.heredoc",
      ],
      settings: { foreground: p.type },
    },
    { scope: ["meta.use entity.name.namespace"], settings: { foreground: p.ink } },
    { scope: ["string"], settings: { foreground: p.string } },
    { scope: ["string.unquoted", "string.quoted.single.shell", "string.quoted.double.shell", "string.quoted.heredoc"], settings: { foreground: p.ink } },
    { scope: ["support.type.property-name", "variable.other.key"], settings: { foreground: p.key } },
    { scope: ["constant.numeric", "constant.language"], settings: { foreground: p.ink } },
  ],
}) as ThemeInput;

export const codeThemes = {
  light: themeOf("corporis-code-light", "light", light),
  dark: themeOf("corporis-code-dark", "dark", dark),
};

/** JSON written into a shell heredoc (`<<'JSON'`) is coloured as JSON. */
export const heredocJson = {
  name: "corporis-heredoc-json",
  scopeName: "injection.corporis.heredoc-json",
  injectTo: ["source.shell"],
  injectionSelector:
    "L:string.quoted.heredoc -meta.structure.dictionary.json -meta.structure.array.json -string.quoted.double.json",
  patterns: [{ include: "source.json" }],
  embeddedLangs: ["json"],
} as unknown as LangInput;
