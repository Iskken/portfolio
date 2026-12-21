import type { Metadata } from "next";

import { site } from "@/lib/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  /** YYYY-MM-DD. Set for blog posts */
  publishedTime?: string;
};

/**
 * Search and link-preview tags for a page. A page that sets `openGraph` replaces the root
 * layout's whole object, so the image has to be named here or shared links show no picture.
 */
export function pageMetadata({ title, description, path, publishedTime }: PageMetadata): Metadata {
  const images = ["/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      images,
      ...(publishedTime ? { type: "article", publishedTime, authors: [site.name] } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
