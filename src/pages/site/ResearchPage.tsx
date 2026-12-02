import { lazy, Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { sectionsForPath } from "@/lib/siteMap";

const Research = lazy(() => import("@/components/Research"));
const ThesisSpotlight = lazy(() => import("@/components/ThesisSpotlight"));

const ResearchPage = () => {
  usePageMeta(
    "Research",
    "Publications, accepted abstract, undergraduate thesis, research interests and lab membership of Md. Abu Sufyan.",
    "/research",
  );
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research"
        intro="Peer-reviewed papers, an accepted abstract, my undergraduate thesis on adversarially robust intrusion detection, and the groups I work with."
        contents={sectionsForPath("/research")}
      />
      <Suspense fallback={<div className="min-h-screen" aria-hidden />}>
        <Research />
        <ThesisSpotlight />
      </Suspense>
    </>
  );
};

export default ResearchPage;
