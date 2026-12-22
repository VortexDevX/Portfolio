import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function ProjectBackLink() {
  return (
    <div className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-[1320px] px-5 py-2 sm:px-8 lg:px-12">
        <Link
          href="/#work"
          className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink motion-reduce:transition-none"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          />
          <span>Back to selected work</span>
        </Link>
      </div>
    </div>
  );
}

export function ProjectTraversal({ prev, next }) {
  return (
    <nav
      aria-label="Adjacent projects"
      className="border-t border-line bg-surface"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <Link
          href={`/projects/${prev.slug}`}
          className="group flex min-h-[96px] flex-col justify-center px-5 py-6 transition-colors duration-150 hover:bg-canvas sm:px-8 lg:px-12 motion-reduce:transition-none"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
            <span>Previous project</span>
          </span>
          <span className="mt-1 font-display text-xl font-semibold text-ink transition-colors duration-150 group-hover:text-accent motion-reduce:transition-none">
            {prev.title}
          </span>
        </Link>

        <Link
          href={`/projects/${next.slug}`}
          className="group flex min-h-[96px] flex-col items-start justify-center px-5 py-6 transition-colors duration-150 hover:bg-canvas sm:items-end sm:px-8 sm:text-right lg:px-12 motion-reduce:transition-none"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <span>Next project</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </span>
          <span className="mt-1 font-display text-xl font-semibold text-ink transition-colors duration-150 group-hover:text-accent motion-reduce:transition-none">
            {next.title}
          </span>
        </Link>
      </div>
    </nav>
  );
}
