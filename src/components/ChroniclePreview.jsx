"use client";

import { useRef } from "react";
import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const MODES = [
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "light", label: "Light", Icon: Sun },
];

export function ThemeSwitcher({ mode, onChange }) {
  const prefersReduced = useReducedMotion();
  const buttonRefs = useRef({});

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = mode === "dark" ? "light" : "dark";
      onChange(next);
      buttonRefs.current[next]?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Chronicle preview appearance"
      onKeyDown={onKeyDown}
      className="inline-flex items-center rounded-full bg-subtle p-1"
    >
      {MODES.map(({ id, label, Icon }) => {
        const selected = mode === id;
        return (
          <button
            key={id}
            ref={(node) => {
              buttonRefs.current[id] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none ${
              selected ? "text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="chronicle-theme-pill"
                aria-hidden="true"
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 34 }
                }
                className="absolute inset-0 rounded-full bg-surface shadow-[0_2px_8px_-2px_rgba(20,20,19,0.12)]"
              />
            )}
            <Icon
              aria-hidden="true"
              className={`relative z-10 h-4 w-4 ${selected ? "text-accent" : ""}`}
            />
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ChronicleStage({
  mode,
  darkSrc,
  darkAlt,
  lightSrc,
  lightAlt,
  priority = false,
}) {
  const prefersReduced = useReducedMotion();
  const isLight = mode === "light";
  const transition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.25, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="rounded-2xl bg-tint-chronicle p-4 sm:p-6 lg:p-8">
      <div className="relative aspect-[1863/965] w-full overflow-hidden rounded-lg border border-ink/10 bg-[#18141E] shadow-plate">
        <motion.div
          animate={{ opacity: isLight ? 0 : 1 }}
          initial={false}
          transition={transition}
          aria-hidden={isLight}
          className="absolute inset-0"
        >
          <Image
            src={darkSrc}
            alt={darkAlt}
            fill
            priority={priority}
            sizes="(max-width: 1023px) 100vw, 800px"
            className="object-cover object-top"
          />
        </motion.div>
        <motion.div
          animate={{ opacity: isLight ? 1 : 0 }}
          initial={false}
          transition={transition}
          aria-hidden={!isLight}
          className="absolute inset-0"
        >
          <Image
            src={lightSrc}
            alt={lightAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 800px"
            className="object-cover object-top"
          />
        </motion.div>
      </div>
    </div>
  );
}
