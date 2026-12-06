/** What a docs page passes to `<Content components={mdxComponents} />`, so
 *  every fenced block and table in MDX is drawn the docs way. Callout is
 *  imported by the pages that use it. */
import CodeBlock from "./CodeBlock.astro";
import Table from "./Table.astro";

export const mdxComponents = { pre: CodeBlock, table: Table };
