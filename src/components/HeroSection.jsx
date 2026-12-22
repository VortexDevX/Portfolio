"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../data/experience";

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex max-w-[1320px] flex-col justify-center px-5 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14 lg:min-h-[58dvh] lg:px-12 lg:pb-12 lg:pt-14"
    >
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="lg:col-span-7"
        >
          <p className="mb-4 text-sm font-medium text-ink-muted">
            {profile.location}
            <span className="mx-2 text-ink-muted/70" aria-hidden="true">
              /
            </span>
            {profile.degreeLine}
          </p>
          <h1
            id="hero-heading"
            className="max-w-[19ch] text-balance font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink"
          >
            Full-stack software
            <br />
            built end to end.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
          className="lg:col-span-5 lg:pb-1"
        >
          <p className="max-w-[46ch] text-pretty text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.6] text-ink-secondary">
            {profile.summary}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-surface transition-all duration-200 hover:bg-[#2A2A27] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>View work</span>
              <ArrowDownRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
              />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-subtle px-5 text-sm font-medium text-ink transition-all duration-200 hover:bg-[#E2DFD7] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>Resume PDF</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink motion-reduce:transition-none motion-reduce:transform-none"
              />
            </a>
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="mt-10 h-px w-full bg-line sm:mt-12 lg:mt-14"
      />
    </section>
  );
}
