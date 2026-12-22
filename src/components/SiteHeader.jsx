"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/experience";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function SiteHeader({ isHome = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef(null);

  const hrefFor = (id) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (!isHome) return;
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 motion-reduce:transition-none ${
        scrolled || menuOpen
          ? "bg-canvas/95 backdrop-blur-md border-b border-line"
          : "bg-canvas/85 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href={isHome ? "#top" : "/"}
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-[44px] items-center font-display text-base font-semibold tracking-[-0.02em] text-ink transition-colors duration-200 hover:text-accent motion-reduce:transition-none"
        >
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isHome && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={hrefFor(item.id)}
                aria-current={active ? "location" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none ${
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-ink-secondary hover:bg-subtle/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-medium text-surface transition-all duration-200 hover:bg-[#2A2A27] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
          >
            <span>Resume PDF</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-ink px-3.5 text-sm font-medium text-surface transition-colors duration-200 hover:bg-[#2A2A27] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
          >
            <span>Resume</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-200 hover:border-line-strong active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line bg-surface md:hidden"
          >
            <div className="mx-auto flex max-w-[1320px] flex-col gap-1 px-5 py-3 sm:px-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.id}
                  href={hrefFor(item.id)}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-ink transition-colors duration-150 hover:bg-subtle motion-reduce:transition-none"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium text-ink transition-colors duration-150 hover:bg-subtle motion-reduce:transition-none"
              >
                <span>Resume PDF</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink-muted" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
