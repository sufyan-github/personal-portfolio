import { lazy, Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { sectionsForPath } from "@/lib/siteMap";

const Achievements = lazy(() => import("@/components/Achievements"));
const CommunityImpact = lazy(() => import("@/components/CommunityImpact"));
const Memberships = lazy(() => import("@/components/Memberships"));
const Gallery = lazy(() => import("@/components/Gallery"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Blog = lazy(() => import("@/components/Blog"));

// Testimonials and the blog render nothing until they have published entries,
// so they are left out of the contents bar.
const CONTENTS = sectionsForPath("/activities").filter((section) => !["testimonials", "blog"].includes(section.id));

const ActivitiesPage = () => {
  usePageMeta(
    "Activities",
    "Achievements, community work, memberships and event photos of Md. Abu Sufyan.",
    "/activities",
  );
  return (
    <>
      <PageHeader
        eyebrow="Beyond the desk"
        title="Activities"
        intro="Recognition, volunteering, the communities I belong to, and photos from workshops and events."
        contents={CONTENTS}
      />
      <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
        <Achievements />
        <CommunityImpact />
        <Memberships />
        <Gallery />
        <div id="testimonials">
          <Testimonials />
        </div>
        <Blog />
      </Suspense>
    </>
  );
};

export default ActivitiesPage;
