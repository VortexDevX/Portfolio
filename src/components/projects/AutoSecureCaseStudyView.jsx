import { autosecureCaseStudy as data } from "../../data/autosecureCaseStudy";
import ProjectGallery from "./ProjectGallery";
import {
  CaseStudyHero,
  CaseStudyOverview,
  CaseStudyTechnicalSections,
} from "./CaseStudyParts";

export default function AutoSecureCaseStudyView() {
  return (
    <div>
      <CaseStudyHero
        title={data.title}
        subtitle={data.subtitle}
        summary={data.summary}
        stats={data.stats}
        liveUrl={data.liveUrl}
        repositoryLabel={data.repositoryLabel}
        tintClass="bg-tint-autosecure"
      />

      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-6">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Product screens
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Switch views below or use the left and right arrow keys.
          </p>
        </div>

        <ProjectGallery media={data.media} tintClass="bg-tint-autosecure" />
      </section>

      <CaseStudyOverview data={data} />

      <CaseStudyTechnicalSections
        data={data}
        flowsTitle="Auth and subsystem flows"
        securityTitle="Security and privacy"
      />
    </div>
  );
}
