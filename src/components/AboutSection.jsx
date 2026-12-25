import { ArrowUpRight } from "lucide-react";
import {
  certifications,
  education,
  experiences,
  skillGroups,
} from "../data/experience";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1320px] scroll-mt-20 border-t border-line px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      {/* Bio & Experience */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="about-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
          >
            About
          </h2>
          <p className="mt-5 max-w-[44ch] text-pretty text-base leading-[1.7] text-ink-secondary">
            Computer Engineering student in Ahmedabad building full-stack web apps—from database schema and API security to UI and deployment.
          </p>
        </div>

        <div className="space-y-12 lg:col-span-7">
          <div>
            <h3 className="text-sm font-semibold text-ink-muted">Experience</h3>
            <div className="mt-4 divide-y divide-line border-t border-line">
              {experiences.map((item) => (
                <article key={item.id} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">
                      {item.role}
                    </h4>
                    <span className="text-sm font-medium text-ink-muted tabular-nums-clean">
                      {item.period} · {item.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-base font-medium text-ink-secondary">
                    {item.organization}
                  </p>
                  <p className="mt-3 max-w-[60ch] text-pretty text-base leading-[1.65] text-ink-secondary">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex flex-col items-start gap-1">
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover motion-reduce:transition-none"
                      >
                        <span>View internship work</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                        />
                      </a>
                    )}
                    {item.highlights?.length > 0 && (
                      <details className="group w-full">
                        <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                          <span>Details</span>
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
                          >
                            +
                          </span>
                        </summary>
                        <ul className="mt-1 max-w-[60ch] space-y-2 pb-2 text-sm leading-relaxed text-ink-secondary">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-0.5 font-mono text-xs text-accent"
                              >
                                —
                              </span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-line pt-10 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-ink-muted">Education</h3>
              {education.map((item) => (
                <div key={item.id} className="mt-4">
                  <p className="font-display text-lg font-semibold leading-snug text-ink">
                    {item.degree}
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted tabular-nums-clean">
                    {item.period}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink-muted">
                Recognition
              </h3>
              {certifications.map((item) => (
                <div key={item.id} className="mt-4">
                  <p className="font-display text-lg font-semibold leading-snug text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted tabular-nums-clean">
                    {item.issuer} · {item.year}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover motion-reduce:transition-none"
                    >
                      <span>View certificate</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Technical capabilities — open typographic columns, no spreadsheet grid */}
      <div className="mt-20 border-t border-line pt-14 sm:mt-24 sm:pt-16">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            Technical capabilities
          </h3>
          <p className="text-sm text-ink-muted">
            Core stack across web, backend, storage, and tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <h4 className="text-sm font-semibold text-ink">{group.label}</h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md bg-subtle px-2.5 py-1 text-[13px] font-medium text-ink-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
