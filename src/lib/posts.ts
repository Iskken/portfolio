import { readdir } from "node:fs/promises";
import { join } from "node:path";

import type { ComponentType } from "react";

export type PostMetadata = {
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** Drafts show up in `npm run dev` only */
  draft?: boolean;
};

export type Post = PostMetadata & { slug: string };

type PostModule = { default: ComponentType; metadata: PostMetadata };

/** A post is one file, src/content/blog/<slug>.mdx, that exports `metadata`. */
export function importPost(slug: string): Promise<PostModule> {
  return import(`@/content/blog/${slug}.mdx`);
}

/** All published posts, newest first. Read at build time. */
export async function getPosts(): Promise<Post[]> {
  const files = await readdir(join(process.cwd(), "src/content/blog"));
  const posts = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx"))
      .map(async (f) => {
        const slug = f.replace(/\.mdx$/, "");
        const { metadata } = await importPost(slug);
        return { slug, ...metadata };
      }),
  );
  return posts
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
