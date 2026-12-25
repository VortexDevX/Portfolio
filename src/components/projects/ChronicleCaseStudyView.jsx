"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { chronicleCaseStudy as data } from "../../data/chronicleCaseStudy";
import { ChronicleStage, ThemeSwitcher } from "../ChroniclePreview";
import CaseStudySectionNav from "./CaseStudySectionNav";
import ImageLightbox from "./ImageLightbox";
import {
  CaseStudyHero,
  CaseStudyOverview,
  CaseStudyRow,
  CaseStudyTechnicalSections,
} from "./CaseStudyParts";

const SECTIONS = [
  { id: "themes", label: "Themes" },
  { id: "overview", label: "Overview" },
  { id: "pipeline", label: "Pipeline" },
  { id: "capabilities", label: "Capabilities" },
  { id: "architecture", label: "Architecture" },
  { id: "flows", label: "Flows" },
  { id: "stack", label: "Stack" },
  { id: "challenges", label: "Challenges" },
  { id: "security", label: "Security" },
  { id: "lessons", label: "Lessons" },
];

export default function ChronicleCaseStudyView() {
  const [mode, setMode] = useState("dark");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const darkMedia =
    data.media.find((item) => item.mode === "dark") || data.media[0];
  const lightMedia =
    data.media.find((item) => item.mode === "light") || data.media[1];
  const activeIndex = mode === "light" ? 1 : 0;
  const activeCaption =
    mode === "light" ? lightMedia.caption : darkMedia.caption;

  return (
    <div>
      <CaseStudyHero
        title={data.title}
        subtitle={data.subtitle}
        summary={data.summary}
        stats={data.stats}
        liveUrl={data.liveUrl}
        githubUrl={data.githubUrl}
        tintClass="bg-tint-chronicle"
      />

      <CaseStudySectionNav sections={SECTIONS} />

      <section
        id="themes"
        className="mx-auto max-w-[1320px] scroll-mt-32 px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Dark and light themes
            </h2>
            <p className="mt-1 max-w-[60ch] text-sm text-ink-secondary">
              {activeCaption}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ThemeSwitcher mode={mode} onChange={setMode} />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Inspect screenshot full size"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-subtle px-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-[#E2DFD7] motion-reduce:transition-none"
            >
              <Maximize2 aria-hidden="true" className="h-4 w-4 text-ink-muted" />
              <span>Full size</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Enlarge ${mode} theme screenshot`}
          className="block w-full cursor-zoom-in rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ChronicleStage
            mode={mode}
            darkSrc={darkMedia.src}
            darkAlt={darkMedia.alt}
            lightSrc={lightMedia.src}
            lightAlt={lightMedia.alt}
            priority
          />
        </button>

        {lightboxOpen && (
          <ImageLightbox
            items={data.media}
            index={activeIndex}
            onIndexChange={(nextIdx) =>
              setMode(data.media[nextIdx]?.mode === "light" ? "light" : "dark")
            }
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </section>

      <CaseStudyOverview data={data} />

      <CaseStudyRow
        id="pipeline"
        title="Bounded cron pipeline"
        intro="Scheduled checks run inside explicit serverless limits instead of unbounded loops."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {data.pipelineDetails.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-surface p-5 ring-1 ring-line"
            >
              <p className="text-xs font-medium text-ink-muted">{item.title}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-accent tabular-nums-clean">
                {item.value}
              </p>
              <p className="mt-2.5 text-pretty text-sm leading-relaxed text-ink-secondary">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </CaseStudyRow>

      <CaseStudyTechnicalSections
        data={data}
        diagramVariant="chronicle"
        flowsTitle="Key request flows"
        securityTitle="Security and reliability"
      />
    </div>
  );
}
