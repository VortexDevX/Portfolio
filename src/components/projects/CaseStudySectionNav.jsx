"use client";

import { useEffect, useRef, useState } from "react";

export default function CaseStudySectionNav({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || "");
  const scrollerRef = useRef(null);
  const linkRefs = useRef({});

  useEffect(() => {
    const targets = sections
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!targets.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const container = scrollerRef.current;
    const activeLink = linkRefs.current[activeId];
    if (!container || !activeLink || container.scrollWidth <= container.clientWidth) {
      return;
    }
    const targetLeft =
      activeLink.offsetLeft - container.clientWidth / 2 + activeLink.offsetWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "auto" });
  }, [activeId]);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-16 z-30 border-b border-line bg-canvas/95 backdrop-blur-md"
    >
      <div
        ref={scrollerRef}
        className="no-scrollbar mx-auto flex max-w-[1320px] items-center gap-1 overflow-x-auto px-5 py-1.5 sm:px-8 lg:px-12"
      >
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              ref={(node) => {
                linkRefs.current[section.id] = node;
              }}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(section.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none ${
                isActive
                  ? "bg-accent-soft text-accent"
                  : "text-ink-muted hover:bg-subtle/70 hover:text-ink"
              }`}
            >
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
