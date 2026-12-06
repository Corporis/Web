/** Modules the rspack build understands: CSS Modules, images and MDX. */
declare module "*.module.css" {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
declare module "*.css";
declare module "*.png" {
  const url: string;
  export default url;
}
declare module "*.mdx" {
  import type { ComponentType } from "react";
  const Content: ComponentType<{ components?: Record<string, ComponentType<any>> }>;
  export default Content;
}

declare namespace NodeJS {
  interface ProcessEnv {
    readonly PUBLIC_NERVI_URL?: string;
    readonly PUBLIC_CORDIS_URL?: string;
  }
}

/** MDX's React provider. Rspress compiles MDX with `providerImportSource:
 *  "@mdx-js/react"` and aliases it to its own copy, so the theme hands
 *  components to MDX through the same instance. */
declare module "@mdx-js/react" {
  import type { ComponentType, ReactNode } from "react";
  export function MDXProvider(props: { components?: Record<string, ComponentType<any>>; children?: ReactNode }): ReactNode;
}
