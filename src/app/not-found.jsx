import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
        <p className="font-mono text-sm font-medium text-accent tabular-nums-clean">
          404
        </p>
        <h1 className="mt-3 max-w-[18ch] text-balance font-display text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
          This page doesn’t exist.
        </h1>
        <p className="mt-4 max-w-[46ch] text-pretty text-base leading-[1.65] text-ink-secondary sm:text-lg">
          The link may be outdated or mistyped. Head back to selected work or
          return to the homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#work"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-surface transition-all duration-200 hover:bg-[#2A2A27] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
          >
            <span>View selected work</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </Link>
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-subtle px-5 text-sm font-medium text-ink transition-all duration-200 hover:bg-[#E2DFD7] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-ink motion-reduce:transition-none motion-reduce:transform-none"
            />
            <span>Go home</span>
          </Link>
        </div>
      </main>
      <SiteFooter showTopLink={false} />
    </div>
  );
}
