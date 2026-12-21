import type { Metadata } from "next";
import Link from "next/link";

import { NewsletterSignup } from "@/components/newsletter/newsletter-signup";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, getPosts, importPost } from "@/lib/posts";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { metadata: post } = await importPost(slug);
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    publishedTime: post.date,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { default: Content, metadata: post } = await importPost(slug);

  return (
    <main className="gutter mx-auto max-w-6xl py-10 sm:py-14">
      <Link href="/blog" className="font-mono text-sm text-ink-soft hover:text-orange">
        ← All posts
      </Link>
      <article className="mx-auto mt-8 max-w-3xl">
        <header className="space-y-5 border-b border-line pb-8">
          <time dateTime={post.date} className="eyebrow block">
            {formatDate(post.date)}
          </time>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="text-lg leading-relaxed text-ink-soft sm:text-xl">{post.description}</p>
        </header>
        <div className="space-y-6 pt-8">
          <Content />
        </div>
      </article>
      <NewsletterSignup className="mx-auto mt-16 max-w-3xl" />
    </main>
  );
}
