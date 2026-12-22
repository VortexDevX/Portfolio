import { ArrowUp } from "lucide-react";
import { profile } from "../data/experience";

const SITE_HOST = profile.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function SiteFooter({ showTopLink = true }) {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p>
          <span className="font-medium text-ink">{profile.name}</span>
          <span className="mx-2 text-ink-muted/70" aria-hidden="true">
            ·
          </span>
          <span>{profile.location}</span>
          <span className="mx-2 text-ink-muted/70" aria-hidden="true">
            ·
          </span>
          <span>{SITE_HOST}</span>
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-ink-muted transition-colors duration-200 hover:text-ink motion-reduce:transition-none"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-ink-muted transition-colors duration-200 hover:text-ink motion-reduce:transition-none"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-ink-muted transition-colors duration-200 hover:text-ink motion-reduce:transition-none"
          >
            Resume PDF
          </a>
          {showTopLink && (
            <a
              href="#top"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 font-medium text-ink transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
            >
              <span>Top</span>
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
