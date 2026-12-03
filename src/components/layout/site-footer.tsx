import { Kalpak } from "@/components/brand/kalpak";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="gutter mx-auto flex max-w-6xl flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-sm text-ink-soft">
          <Kalpak className="h-7 w-6" />
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          <li>
            <a className="hover:text-orange" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a className="hover:text-orange" href={site.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>
            <a className="hover:text-orange" href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
