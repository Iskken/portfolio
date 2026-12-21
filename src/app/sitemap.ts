import type { MetadataRoute } from "next";

import { getPosts } from "@/lib/posts";
import { caseStudies, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: site.url },
    ...caseStudies.map((c) => ({ url: `${site.url}/work/${c.slug}` })),
    { url: `${site.url}/blog` },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
    { url: `${site.url}/work-with-me` },
  ];
}
