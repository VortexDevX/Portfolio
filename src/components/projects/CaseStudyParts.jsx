import { ArrowUpRight, Lock } from "lucide-react";

export function CaseStudyHero({
  title,
  subtitle,
  summary,
  stats,
  liveUrl,
  githubUrl,
  repositoryLabel,
  tintClass,
}) {
  return (
    <section className={`${tintClass} border-b border-ink/10`}>
      <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-ink-muted">{subtitle}</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
              {title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-pretty text-base leading-[1.65] text-ink-secondary sm:text-lg">
              {summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:col-span-5 lg:justify-end">
            {liveUrl && (
              <a
                href={liveUrl}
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
            {githubUrl ? (
              <a
                href={githubUrl}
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
            ) : repositoryLabel ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                <Lock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>{repositoryLabel}</span>
              </span>
            ) : null}
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-xs font-medium text-ink-muted">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-ink tabular-nums-clean sm:text-xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CaseStudyRow({ title, intro, children }) {
  return (
    <section className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 border-t border-line px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
      <div className="lg:col-span-4">
        <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
          {title}
        </h2>
        {intro && (
          <p className="mt-3 max-w-[34ch] text-pretty text-sm leading-relaxed text-ink-muted">
            {intro}
          </p>
        )}
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}

function ArchitectureFlow({ steps }) {
  return (
    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {steps.map((step, idx) => (
        <li
          key={step}
          className="flex items-start gap-3 rounded-xl bg-surface p-4 ring-1 ring-line"
        >
          <span className="mt-0.5 font-mono text-xs font-medium text-accent tabular-nums-clean">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-medium leading-snug text-ink">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

function StackGroups({ stack }) {
  const groups = [
    { label: "Frontend", items: stack.frontend },
    { label: "Backend", items: stack.backend },
    { label: "Storage & integrations", items: stack.integrations },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="text-sm font-semibold text-ink">{group.label}</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-md bg-subtle px-2.5 py-1 text-[13px] font-medium text-ink-secondary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function CaseStudyOverview({ data }) {
  return (
    <CaseStudyRow title="Problem and solution">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-ink-muted">Problem</h3>
          <p className="mt-2.5 text-pretty text-base leading-[1.65] text-ink-secondary">
            {data.problem}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink-muted">Solution</h3>
          <p className="mt-2.5 text-pretty text-base leading-[1.65] text-ink-secondary">
            {data.solution}
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <h3 className="text-sm font-semibold text-ink-muted">
          Product surfaces
        </h3>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {data.productSurfaces.map((surface) => (
            <li
              key={surface}
              className="text-sm leading-relaxed text-ink-secondary"
            >
              <span className="mr-2 font-mono text-xs text-accent">—</span>
              {surface}
            </li>
          ))}
        </ul>
      </div>
    </CaseStudyRow>
  );
}

export function CaseStudyTechnicalSections({
  data,
  flowsTitle = "Key request flows",
  securityTitle = "Security and reliability",
}) {
  return (
    <>
      <CaseStudyRow title="Core capabilities">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.featureGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-lg font-semibold text-ink">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mr-2 font-mono text-xs text-accent">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CaseStudyRow>

      <CaseStudyRow title="Architecture">
        <ArchitectureFlow steps={data.architecture} />

        <div className="mt-10 grid grid-cols-1 gap-5 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.backendLayers.map((layer) => (
            <div key={layer.title}>
              <h3 className="text-sm font-semibold text-ink">{layer.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {layer.body}
              </p>
            </div>
          ))}
        </div>
      </CaseStudyRow>

      <CaseStudyRow title={flowsTitle}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.requestFlows.map((flow) => (
            <div key={flow.title}>
              <h3 className="font-display text-lg font-semibold text-ink">
                {flow.title}
              </h3>
              <ol className="mt-4 space-y-2.5">
                {flow.items.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-0.5 font-mono text-xs text-accent tabular-nums-clean">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-8 md:grid-cols-3">
          {data.architectureNotes.map((note) => (
            <div key={note.title}>
              <h3 className="text-sm font-semibold text-ink">{note.title}</h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-secondary">
                {note.body}
              </p>
            </div>
          ))}
        </div>
      </CaseStudyRow>

      <CaseStudyRow title="Technology stack">
        <StackGroups stack={data.stack} />
      </CaseStudyRow>

      <CaseStudyRow title="Engineering challenges">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.challenges.map((item) => (
            <div key={item.title} className="border-t border-line pt-4">
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-secondary">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </CaseStudyRow>

      <CaseStudyRow title={securityTitle}>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {data.securityDecisions.map((decision) => (
            <li
              key={decision}
              className="text-sm leading-relaxed text-ink-secondary"
            >
              <span className="mr-2 font-mono text-xs text-accent">—</span>
              {decision}
            </li>
          ))}
        </ul>
      </CaseStudyRow>

      <CaseStudyRow title="Lessons learned">
        <ul className="space-y-2.5">
          {data.lessons.map((lesson) => (
            <li
              key={lesson}
              className="max-w-[65ch] text-pretty text-base leading-relaxed text-ink-secondary"
            >
              <span className="mr-2 font-mono text-xs text-accent">—</span>
              {lesson}
            </li>
          ))}
        </ul>
      </CaseStudyRow>
    </>
  );
}
