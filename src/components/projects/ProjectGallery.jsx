"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import DeviceFrame from "../DeviceFrame";

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectGallery({ media, tintClass = "bg-subtle" }) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const tabRefs = useRef([]);

  if (!media?.length) return null;

  const total = media.length;
  const active = media[index] || media[0];
  const isPortrait = active.src.includes("android-app");

  const goTo = (nextIdx, moveFocus = false) => {
    const wrapped = (nextIdx + total) % total;
    setIndex(wrapped);
    if (moveFocus) {
      tabRefs.current[wrapped]?.focus();
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1, true);
    }
  };

  return (
    <div className="space-y-4">
      <div className={`rounded-2xl ${tintClass} p-4 sm:p-6 lg:p-8`}>
        <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[420px] lg:min-h-[500px]">
          <motion.div
            key={active.src}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={
              prefersReduced ? { duration: 0 } : { duration: 0.24, ease: EASE }
            }
            className="flex w-full items-center justify-center"
          >
            {isPortrait ? (
              <div className="mx-auto w-[210px] sm:w-[240px]">
                <DeviceFrame
                  src={active.src}
                  alt={active.alt}
                  priority
                  sizes="(max-width: 639px) 240px, 320px"
                />
              </div>
            ) : (
              <div className="relative aspect-[1863/965] w-full overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-plate">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1023px) 100vw, 1140px"
                  className="object-contain bg-surface"
                />
              </div>
            )}
          </motion.div>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-ink/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold text-ink">
              {active.title}
            </p>
            <p className="mt-1 max-w-[68ch] text-pretty text-sm leading-relaxed text-ink-secondary">
              {active.caption}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={active.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-surface px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-subtle motion-reduce:transition-none"
            >
              <span>Full image</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-ink-muted" />
            </a>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous screenshot"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-ink transition-colors duration-150 hover:bg-ink hover:text-surface motion-reduce:transition-none"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next screenshot"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-ink transition-colors duration-150 hover:bg-ink hover:text-surface motion-reduce:transition-none"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {total > 1 && (
        <div
          role="tablist"
          aria-label="Project screenshots"
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-2"
        >
          {media.map((item, idx) => {
            const selected = idx === index;
            return (
              <button
                key={item.src}
                ref={(node) => {
                  tabRefs.current[idx] = node;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(idx)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none ${
                  selected
                    ? "bg-ink text-surface"
                    : "bg-subtle text-ink-secondary hover:bg-[#E2DFD7] hover:text-ink"
                }`}
              >
                <span className="font-mono text-xs tabular-nums-clean opacity-75">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
