import { lazy, Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { sectionsForPath } from "@/lib/siteMap";

const Projects = lazy(() => import("@/components/Projects"));
const GitHubHeatmap = lazy(() => import("@/components/GitHubHeatmap"));
const CodingProfiles = lazy(() => import("@/components/CodingProfiles"));
const TechnicalFootprint = lazy(() => import("@/components/TechnicalFootprint"));

const ProjectsPage = () => {
  usePageMeta(
    "Projects",
    "Software, AI and IoT projects by Md. Abu Sufyan, with code links, plus GitHub activity and coding profiles.",
    "/projects",
  );
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Projects"
        intro="Products in development, AI and research prototypes, and academic projects, with links to the code."
        contents={sectionsForPath("/projects")}
      />
      <Suspense fallback={<div className="min-h-screen" aria-hidden />}>
        <Projects />
        <GitHubHeatmap />
        <div id="coding">
          <CodingProfiles />
        </div>
        <TechnicalFootprint />
      </Suspense>
    </>
  );
};

export default ProjectsPage;
