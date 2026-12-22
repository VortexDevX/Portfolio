import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";

const TINT_BY_SLUG = {
  shadowcore: "bg-tint-shadowcore",
  luxora: "bg-tint-luxora",
  "valorant-circuit": "bg-tint-valorant",
};

export default function StandardProjectView({ project }) {
  const tintClass = TINT_BY_SLUG[project.slug] || "bg-subtle";

  return (
    <div>
      <section className={`${tintClass} border-b border-ink/10`}>
        <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-ink-muted">
                {project.category}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
                {project.title}
              </h1>
              <p className="mt-4 max-w-[60ch] text-pretty text-base leading-[1.65] text-ink-secondary sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:col-span-5 lg:justify-end">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-medium text-surface transition-all duration-200 hover:bg-[#2A2A27] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <span>Live site</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-surface px-5 text-sm font-medium text-ink transition-all duration-200 hover:bg-subtle active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <span>Source code</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </a>
              )}
              {!project.links.live && (
                <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                  <Lock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>Not deployed publicly</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className={`rounded-2xl ${tintClass} p-4 sm:p-6 lg:p-8`}>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-plate">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 1180px"
              className="object-contain bg-surface"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 border-t border-line px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            Outcome
          </h2>
          <p className="mt-3 max-w-[46ch] text-pretty text-base leading-[1.65] text-ink-secondary">
            {project.outcome}
          </p>

          <h2 className="mt-10 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
            Technology stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md bg-subtle px-2.5 py-1 text-[13px] font-medium text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            Engineering highlights
          </h2>
          <ol className="mt-5 divide-y divide-line border-t border-line">
            {project.highlights.map((highlight, idx) => (
              <li
                key={highlight}
                className="flex items-start gap-4 py-4 text-base leading-[1.6] text-ink-secondary"
              >
                <span className="mt-1 font-mono text-xs font-medium text-accent tabular-nums-clean">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
