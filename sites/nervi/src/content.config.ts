import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Docs pages: one MDX file per sidebar item (src/docs/nav.ts orders them). */
const docs = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/docs" }),
  schema: z.object({ title: z.string(), lead: z.string() }),
});

export const collections = { docs };
