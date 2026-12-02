import { lazy, Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import ResumeDownload from "@/components/ResumeDownload";
import { usePageMeta } from "@/hooks/usePageMeta";
import { sectionsForPath } from "@/lib/siteMap";

const Academic = lazy(() => import("@/components/Academic"));
const CareerTimeline = lazy(() => import("@/components/CareerTimeline"));
const Experience = lazy(() => import("@/components/Experience"));
const Leadership = lazy(() => import("@/components/Leadership"));
const IndustrialAttachment = lazy(() => import("@/components/IndustrialAttachment"));
const Skills = lazy(() => import("@/components/Skills"));
const LanguagesSkills = lazy(() => import("@/components/LanguagesSkills"));
const Certifications = lazy(() => import("@/components/Certifications"));

const CVPage = () => {
  usePageMeta(
    "CV",
    "Online CV of Md. Abu Sufyan: education, experience, leadership, industrial training, skills, languages and certificates.",
    "/cv",
  );
  return (
    <>
      <PageHeader
        eyebrow="Curriculum vitae"
        title="Online CV"
        intro="Education, work and teaching, leadership, skills and certificates in one place. The PDF version is below."
        contents={sectionsForPath("/cv")}
        actions={<ResumeDownload />}
      />
      <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
        <div id="academic">
          <Academic />
        </div>
        <CareerTimeline />
        <Experience />
        <Leadership />
        <IndustrialAttachment />
        <Skills />
        <LanguagesSkills />
        <Certifications />
      </Suspense>
    </>
  );
};

export default CVPage;
