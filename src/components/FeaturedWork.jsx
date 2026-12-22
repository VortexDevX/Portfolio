"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import DeviceFrame from "./DeviceFrame";
import { ChronicleStage, ThemeSwitcher } from "./ChroniclePreview";

const CARD_TAGS = {
  autosecure: ["Next.js", "Express", "Cloudflare R2"],
  chronicle: ["Next.js 16", "MongoDB", "Kotlin"],
  shadowcore: ["Express", "Socket.IO", "Discord.js v14"],
  luxora: ["Next.js", "Redux Toolkit", "Cloudinary"],
  "valorant-circuit": ["Next.js 16", "MongoDB", "Zod"],
};

const SHORT_PITCH = {
  autosecure:
    "Multi-tenant SaaS for insurance agencies covering policies, KYC documents, renewals, and billing quotas across web and Android.",
  chronicle:
    "Self-hosted tracker and novel reading room for Anime, Manhwa, Donghua, and Light Novels with a Kotlin Android companion.",
  shadowcore:
    "Discord management dashboard co-locating Express REST APIs and Discord.js v14 with live Socket.IO updates.",
  luxora:
    "Multi-role e-commerce platform separating shopper, vendor, and admin workflows over one Express and MongoDB backend.",
  "valorant-circuit":
    "Tournament bracket, map veto, and live scoring app with server-validated match state.",
};

const TINT_CLASS = {
  shadowcore: "bg-tint-shadowcore",
  luxora: "bg-tint-luxora",
  "valorant-circuit": "bg-tint-valorant",
};

function SoftTag({ children }) {
  return (
    <span className="inline-flex items-center rounded-md bg-subtle px-2.5 py-1 text-[13px] font-medium text-ink-secondary">
      {children}
    </span>
  );
}

function ProjectLink({ href, children, variant = "primary" }) {
  const base =
    "group/btn inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-all duration-200 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none";
  const styles =
    variant === "primary"
      ? "bg-ink text-surface hover:bg-[#2A2A27]"
      : "bg-subtle text-ink hover:bg-[#E2DFD7]";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
      />
    </Link>
  );
}

function ExternalAction({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/ext inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-subtle px-4 text-sm font-medium text-ink transition-all duration-200 hover:bg-[#E2DFD7] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 group-hover/ext:text-ink motion-reduce:transition-none motion-reduce:transform-none"
      />
    </a>
  );
}

function SecondaryCard({ project, className = "" }) {
  const tags = CARD_TAGS[project.slug] || project.stack.slice(0, 3);
  const tint = TINT_CLASS[project.slug] || "bg-subtle";

  return (
    <article className={`group flex h-full flex-col ${className}`}>
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} project details`}
        className={`block overflow-hidden rounded-2xl ${tint} p-4 sm:p-5 lg:flex lg:h-[316px] lg:items-center lg:justify-center lg:p-6 xl:h-[400px]`}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-plate">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1920}
            height={1080}
            sizes="(max-width: 1023px) 100vw, 680px"
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
          />
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 max-w-[46ch] text-pretty text-base leading-[1.6] text-ink-secondary">
          {SHORT_PITCH[project.slug] || project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <SoftTag key={tag}>{tag}</SoftTag>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <ProjectLink href={`/projects/${project.slug}`}>
            View project
          </ProjectLink>
          {project.links.live && (
            <ExternalAction href={project.links.live}>Live site</ExternalAction>
          )}
          {project.links.github && (
            <ExternalAction href={project.links.github}>GitHub</ExternalAction>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedWork() {
  const [chronicleMode, setChronicleMode] = useState("dark");

  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  const autosecure = bySlug.autosecure;
  const chronicle = bySlug.chronicle;
  const shadowcore = bySlug.shadowcore;
  const luxora = bySlug.luxora;
  const valorant = bySlug["valorant-circuit"];

  if (!autosecure || !chronicle) return null;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1320px] scroll-mt-20 px-5 pb-20 pt-2 sm:px-8 sm:pb-28 lg:px-12 lg:pb-32"
    >
      <div className="mb-12 sm:mb-16">
        <h2
          id="work-heading"
          className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
        >
          Selected work
        </h2>
      </div>

      <div className="space-y-20 sm:space-y-28 lg:space-y-32">
        {/* AutoSecure — asymmetric feature spread */}
        <article className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Link
              href={`/projects/${autosecure.slug}`}
              aria-label="Open AutoSecure case study"
              className="relative block rounded-2xl bg-tint-autosecure p-4 sm:p-6 lg:p-8 lg:pb-10 lg:pr-24"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_136px] sm:items-end lg:block">
                <div className="relative aspect-[1863/965] w-full overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-plate">
                  <Image
                    src={autosecure.image}
                    alt={autosecure.imageAlt}
                    width={1863}
                    height={965}
                    priority
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 62vw, 720px"
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </div>

                <div className="mx-auto w-[176px] sm:mx-0 sm:w-[136px] lg:absolute lg:bottom-4 lg:right-4 lg:w-[144px] xl:w-[152px]">
                  <DeviceFrame
                    src="/texture/android-app.webp"
                    alt="AutoSecure Android companion app screen"
                    className="transition-transform duration-300 ease-out lg:group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </div>
              </div>
            </Link>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-[clamp(1.625rem,2.4vw,2.125rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
              <Link
                href={`/projects/${autosecure.slug}`}
                className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
              >
                {autosecure.title}
              </Link>
            </h3>
            <p className="mt-1.5 max-w-[38ch] text-pretty text-base leading-[1.65] text-ink-secondary">
              {SHORT_PITCH.autosecure}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {CARD_TAGS.autosecure.map((tag) => (
                <SoftTag key={tag}>{tag}</SoftTag>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <ProjectLink href={`/projects/${autosecure.slug}`}>
                Read case study
              </ProjectLink>
              {autosecure.links.live && (
                <ExternalAction href={autosecure.links.live}>
                  Live site
                </ExternalAction>
              )}
            </div>
          </div>
        </article>

        {/* Chronicle — reversed asymmetric spread with interactive Dark/Light switch */}
        <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <h3 className="font-display text-[clamp(1.625rem,2.4vw,2.125rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
              <Link
                href={`/projects/${chronicle.slug}`}
                className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
              >
                {chronicle.title}
              </Link>
            </h3>
            <p className="mt-1.5 max-w-[38ch] text-pretty text-base leading-[1.65] text-ink-secondary">
              {SHORT_PITCH.chronicle}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {CARD_TAGS.chronicle.map((tag) => (
                <SoftTag key={tag}>{tag}</SoftTag>
              ))}
            </div>
            <div className="mt-6">
              <ThemeSwitcher mode={chronicleMode} onChange={setChronicleMode} />
            </div>
            <div className="mt-7 flex flex-col items-start gap-3">
              <ProjectLink href={`/projects/${chronicle.slug}`}>
                Read case study
              </ProjectLink>
              {(chronicle.links.live || chronicle.links.github) && (
                <div className="flex flex-wrap gap-3">
                  {chronicle.links.live && (
                    <ExternalAction href={chronicle.links.live}>
                      Live site
                    </ExternalAction>
                  )}
                  {chronicle.links.github && (
                    <ExternalAction href={chronicle.links.github}>
                      GitHub
                    </ExternalAction>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-8">
            <Link
              href={`/projects/${chronicle.slug}`}
              aria-label="Open Chronicle case study"
              className="group block"
            >
              <ChronicleStage
                mode={chronicleMode}
                darkSrc={chronicle.image}
                darkAlt={chronicle.imageAlt}
                lightSrc={chronicle.secondaryImage}
                lightAlt={chronicle.secondaryImageAlt}
              />
            </Link>
          </div>
        </article>

        {/* Secondary asymmetric row: ShadowCore (7) + Luxora (5) */}
        {shadowcore && luxora && (
          <div className="grid grid-cols-1 gap-14 border-t border-line pt-16 sm:pt-20 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            <SecondaryCard project={shadowcore} className="lg:col-span-7" />
            <SecondaryCard project={luxora} className="lg:col-span-5" />
          </div>
        )}

        {/* Valorant Circuit — compact full-width horizontal split */}
        {valorant && (
          <article className="group grid grid-cols-1 items-center gap-8 border-t border-line pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Link
                href={`/projects/${valorant.slug}`}
                aria-label="View Valorant Circuit project details"
                className="block overflow-hidden rounded-2xl bg-tint-valorant p-4 sm:p-6"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-plate">
                  <Image
                    src={valorant.image}
                    alt={valorant.imageAlt}
                    width={1914}
                    height={1075}
                    sizes="(max-width: 1023px) 100vw, 720px"
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </div>
              </Link>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                <Link
                  href={`/projects/${valorant.slug}`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
                >
                  {valorant.title}
                </Link>
              </h3>
              <p className="mt-1.5 max-w-[42ch] text-pretty text-base leading-[1.65] text-ink-secondary">
                {SHORT_PITCH["valorant-circuit"]}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {CARD_TAGS["valorant-circuit"].map((tag) => (
                  <SoftTag key={tag}>{tag}</SoftTag>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <ProjectLink href={`/projects/${valorant.slug}`}>
                  View project
                </ProjectLink>
                {valorant.links.live && (
                  <ExternalAction href={valorant.links.live}>
                    Live site
                  </ExternalAction>
                )}
                {valorant.links.github && (
                  <ExternalAction href={valorant.links.github}>
                    GitHub
                  </ExternalAction>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
