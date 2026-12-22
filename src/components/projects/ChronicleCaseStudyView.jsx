"use client";

import { useState } from "react";
import { chronicleCaseStudy as data } from "../../data/chronicleCaseStudy";
import { ChronicleStage, ThemeSwitcher } from "../ChroniclePreview";
import {
  CaseStudyHero,
  CaseStudyOverview,
  CaseStudyRow,
  CaseStudyTechnicalSections,
} from "./CaseStudyParts";

export default function ChronicleCaseStudyView() {
  const [mode, setMode] = useState("dark");
  const darkMedia =
    data.media.find((item) => item.mode === "dark") || data.media[0];
  const lightMedia =
    data.media.find((item) => item.mode === "light") || data.media[1];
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

      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Dark and light themes
            </h2>
            <p className="mt-1 max-w-[60ch] text-sm text-ink-secondary">
              {activeCaption}
            </p>
          </div>
          <ThemeSwitcher mode={mode} onChange={setMode} />
        </div>

        <ChronicleStage
          mode={mode}
          darkSrc={darkMedia.src}
          darkAlt={darkMedia.alt}
          lightSrc={lightMedia.src}
          lightAlt={lightMedia.alt}
        />
      </section>

      <CaseStudyOverview data={data} />

      <CaseStudyRow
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
        flowsTitle="Key request flows"
        securityTitle="Security and reliability"
      />
    </div>
  );
}
