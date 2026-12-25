import { autosecureCaseStudy as data } from "../../data/autosecureCaseStudy";
import CaseStudySectionNav from "./CaseStudySectionNav";
import ProjectGallery from "./ProjectGallery";
import {
  CaseStudyHero,
  CaseStudyOverview,
  CaseStudyTechnicalSections,
} from "./CaseStudyParts";

const SECTIONS = [
  { id: "screens", label: "Screens" },
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "architecture", label: "Architecture" },
  { id: "flows", label: "Flows" },
  { id: "stack", label: "Stack" },
  { id: "challenges", label: "Challenges" },
  { id: "security", label: "Security" },
  { id: "lessons", label: "Lessons" },
];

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

      <CaseStudySectionNav sections={SECTIONS} />

      <section
        id="screens"
        className="mx-auto max-w-[1320px] scroll-mt-32 px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
      >
        <div className="mb-6">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Product screens
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Switch views below, click any screen to enlarge, or use the left and
            right arrow keys.
          </p>
        </div>

        <ProjectGallery media={data.media} tintClass="bg-tint-autosecure" />
      </section>

      <CaseStudyOverview data={data} />

      <CaseStudyTechnicalSections
        data={data}
        diagramVariant="autosecure"
        flowsTitle="Auth and subsystem flows"
        securityTitle="Security and privacy"
      />
    </div>
  );
}
