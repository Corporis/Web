import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One MDX file per sidebar item; src/docs/nav.ts orders each section. */
const page = z.object({ title: z.string(), lead: z.string() });

const docs = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/docs" }),
  schema: page,
});

const sdk = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/sdk" }),
  schema: page,
});

export const collections = { docs, sdk };
