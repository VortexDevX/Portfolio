import { notFound } from "next/navigation";
import { projects } from "../../../data/projects";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import AutoSecureCaseStudyView from "../../../components/projects/AutoSecureCaseStudyView";
import ChronicleCaseStudyView from "../../../components/projects/ChronicleCaseStudyView";
import StandardProjectView from "../../../components/projects/StandardProjectView";
import {
  ProjectBackLink,
  ProjectTraversal,
} from "../../../components/projects/ProjectTraversal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project not found — Vaibhav Patel" };
  }

  return {
    title: `${project.title} — Vaibhav Patel`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Vaibhav Patel`,
      description: project.summary,
      url: `https://vxdev.in/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.image,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Vaibhav Patel`,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prev = projects[(currentIndex - 1 + projects.length) % projects.length];
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-[100dvh] w-full bg-canvas text-ink">
      <SiteHeader />
      <ProjectBackLink />
      <main>
        {project.slug === "autosecure" ? (
          <AutoSecureCaseStudyView />
        ) : project.slug === "chronicle" ? (
          <ChronicleCaseStudyView />
        ) : (
          <StandardProjectView project={project} />
        )}
      </main>
      <ProjectTraversal prev={prev} next={next} />
      <SiteFooter showTopLink={false} />
    </div>
  );
}
