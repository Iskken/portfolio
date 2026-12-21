import Link from "next/link";

import { NewsletterSignup } from "@/components/newsletter/newsletter-signup";
import { pageMetadata } from "@/lib/metadata";
import { blog } from "@/lib/site";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata = pageMetadata({ title: blog.title, description: blog.description, path: "/blog" });

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main className="gutter mx-auto max-w-6xl py-14 sm:py-20">
      <header className="max-w-3xl space-y-4">
        <p className="eyebrow">Blog</p>
        <h1 className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-6xl">{blog.heading}</h1>
        <p className="text-lg leading-relaxed text-ink-soft sm:text-xl">{blog.description}</p>
      </header>

      {posts.length ? (
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 py-7 focus-visible:outline-2 focus-visible:outline-orange md:grid-cols-[12rem_1fr] md:gap-10"
              >
                <time dateTime={post.date} className="font-mono text-sm text-ink-soft md:pt-1.5">
                  {formatDate(post.date)}
                </time>
                <span className="max-w-3xl space-y-2">
                  <span className="block font-display text-2xl font-extrabold tracking-tight group-hover:text-orange">
                    {post.title}
                  </span>
                  <span className="block leading-relaxed text-ink-soft">{post.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-12 border-y border-line py-7 text-lg">The first post is on its way.</p>
      )}

      <NewsletterSignup className="mt-16" />
    </main>
  );
}
