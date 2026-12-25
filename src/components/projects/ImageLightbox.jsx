"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

function LightboxNavButton({ side, label, onClick, Icon }) {
  const pos = side === "prev" ? "left-0 sm:left-2" : "right-0 sm:right-2";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute ${pos} z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#141413]/80 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-[#141413] motion-reduce:transition-none`}
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

export default function ImageLightbox({
  items,
  index = 0,
  onIndexChange,
  onClose,
}) {
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const handlersRef = useRef({ onClose, onIndexChange });

  useEffect(() => {
    handlersRef.current = { onClose, onIndexChange };
  }, [onClose, onIndexChange]);

  const total = items?.length || 0;
  const safeIndex = total > 0 ? ((index % total) + total) % total : 0;
  const active = items?.[safeIndex];
  const hasMultiple = total > 1 && typeof onIndexChange === "function";

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handlersRef.current.onClose();
        return;
      }
      if (!hasMultiple) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        handlersRef.current.onIndexChange((safeIndex + 1) % total);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlersRef.current.onIndexChange((safeIndex - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasMultiple, safeIndex, total]);

  if (!active || typeof document === "undefined") return null;

  const stop = (event) => event.stopPropagation();

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={active.title || "Screenshot viewer"}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={prefersReduced ? { duration: 0 } : { duration: 0.16, ease: EASE }}
      onClick={onClose}
      className="fixed inset-0 z-50 m-0 flex flex-col justify-between bg-[#141413]/95 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={stop}
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 text-white"
      >
        <div className="min-w-0">
          {active.title && (
            <p className="truncate font-display text-base font-semibold sm:text-lg">
              {active.title}
            </p>
          )}
          {hasMultiple && (
            <p className="font-mono text-xs text-white/75 tabular-nums-clean">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={active.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-white/10 px-3.5 text-sm font-medium text-white ring-1 ring-white/15 transition-colors duration-150 hover:bg-white/20 motion-reduce:transition-none"
          >
            <span className="hidden sm:inline">Open raw file</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close full-size screenshot"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/20 transition-colors duration-150 hover:bg-white hover:text-[#141413] motion-reduce:transition-none"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        onClick={stop}
        className="relative mx-auto my-3 flex min-h-0 w-full max-w-[1440px] flex-1 items-center justify-center"
      >
        {hasMultiple && (
          <LightboxNavButton
            side="prev"
            label="Previous screenshot"
            Icon={ChevronLeft}
            onClick={() => onIndexChange((safeIndex - 1 + total) % total)}
          />
        )}

        {/* Native img renders full-resolution asset crisply inside the modal */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={active.src}
          src={active.src}
          alt={active.alt}
          className="max-h-[76dvh] max-w-full rounded-lg bg-white object-contain shadow-2xl"
        />

        {hasMultiple && (
          <LightboxNavButton
            side="next"
            label="Next screenshot"
            Icon={ChevronRight}
            onClick={() => onIndexChange((safeIndex + 1) % total)}
          />
        )}
      </div>

      {active.caption ? (
        <p
          onClick={stop}
          className="mx-auto max-w-[70ch] text-pretty text-center text-sm leading-relaxed text-white/85"
        >
          {active.caption}
        </p>
      ) : (
        <span aria-hidden="true" className="h-2" />
      )}
    </motion.div>,
    document.body
  );
}
