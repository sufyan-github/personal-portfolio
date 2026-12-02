import { lazy, Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { sectionsForPath } from "@/lib/siteMap";

const ActivityFeed = lazy(() => import("@/components/ActivityFeed"));
const CommunityImpact = lazy(() => import("@/components/CommunityImpact"));
const Memberships = lazy(() => import("@/components/Memberships"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Blog = lazy(() => import("@/components/Blog"));

// Recommendations and the blog render nothing until they have published entries,
// so they are left out of the contents bar.
const CONTENTS = sectionsForPath("/activities").filter((section) => !["testimonials", "blog"].includes(section.id));

const ActivitiesPage = () => {
  usePageMeta(
    "Activities",
    "Dated achievements, teaching, leadership, community work and event photos of Md. Abu Sufyan.",
    "/activities",
  );
  return (
    <>
      <PageHeader
        eyebrow="Beyond the desk"
        title="Activities"
        intro="A dated record of milestones, recognition, teaching, leadership and community work, with photos from the events."
        contents={CONTENTS}
      />
      <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
        <ActivityFeed />
        <CommunityImpact />
        <Memberships />
        <div id="testimonials">
          <Testimonials />
        </div>
        <Blog />
      </Suspense>
    </>
  );
};

export default ActivitiesPage;
