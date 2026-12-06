/** How MDX draws in a docs page: fenced blocks and tables the docs way, and
 *  plain headings and links — without the "#" anchor and new-tab target
 *  Rspress's default theme adds. Callout is imported by the pages that use it. */
import { withBase } from "@rspress/core/runtime";
import { Children, isValidElement, type ComponentProps, type ReactNode } from "react";
import CodeBlock from "./CodeBlock";
import Table from "./Table";

const isAnchor = (child: ReactNode): boolean =>
  isValidElement<{ className?: string }>(child) && child.props.className === "rp-header-anchor";

const withoutAnchor = (children: ReactNode): ReactNode =>
  Children.toArray(children).filter((child) => !isAnchor(child));

const H2 = ({ children, ...rest }: ComponentProps<"h2">) => <h2 {...rest}>{withoutAnchor(children)}</h2>;
const H3 = ({ children, ...rest }: ComponentProps<"h3">) => <h3 {...rest}>{withoutAnchor(children)}</h3>;
const H4 = ({ children, ...rest }: ComponentProps<"h4">) => <h4 {...rest}>{withoutAnchor(children)}</h4>;
const A = ({ target: _target, rel: _rel, href, ...rest }: ComponentProps<"a">) =>
  <a {...rest} href={href?.startsWith("/") && !href.startsWith("//") ? withBase(href) : href} />;

export const mdxComponents = { pre: CodeBlock, table: Table, h2: H2, h3: H3, h4: H4, a: A };
