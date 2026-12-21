import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";

// Styles for the markdown in src/content/blog
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="pt-6 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{children}</h2>
  ),
  h3: ({ children }) => <h3 className="pt-2 text-xl font-bold">{children}</h3>,
  p: ({ children }) => <p className="text-lg leading-relaxed">{children}</p>,
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        className="underline decoration-orange/60 decoration-2 hover:text-orange-deep"
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
      >
        {children}
      </a>
    );
  },
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-orange">{children}</ul>,
  ol: ({ children }) => (
    <ol className="list-decimal space-y-2 pl-6 text-lg leading-relaxed marker:text-orange">{children}</ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="rounded-xl border-l-4 border-orange bg-card p-5 font-semibold">{children}</blockquote>
  ),
  code: ({ children }) => <code className="rounded bg-paper-deep px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>,
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-xl border border-line bg-card p-4 text-sm [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  Figure: ({ caption, ...image }: ImageProps & { caption: string }) => (
    <figure className="space-y-3 py-2">
      <div className="overflow-hidden rounded-xl border border-line bg-white p-2 sm:p-4">
        <Image {...image} alt={image.alt} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full" />
      </div>
      <figcaption className="text-sm leading-relaxed text-ink-soft">{caption}</figcaption>
    </figure>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
