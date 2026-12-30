import { lazy, Suspense } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import { usePageMeta } from "@/hooks/usePageMeta";

const ImpactStats = lazy(() => import("@/components/ImpactStats"));
const OrgLogos = lazy(() => import("@/components/OrgLogos"));
const HomeHighlights = lazy(() => import("@/components/HomeHighlights"));
const FeaturedWork = lazy(() => import("@/components/FeaturedWork"));
const LearningNow = lazy(() => import("@/components/LearningNow"));
const AchievementSlider = lazy(() => import("@/components/AchievementSlider"));
const Contact = lazy(() => import("@/components/Contact"));

const SectionFallback = () => <div className="min-h-[200px]" aria-hidden />;

const Home = () => {
  usePageMeta(
    null,
    "Md. Abu Sufyan — Junior Software Engineer at Scalius Labs, AI & ML instructor, and RUET CSE graduate. Research, software projects, CV and contact.",
    "/",
  );
  return (
    <>
      <div id="home">
        <Hero />
      </div>
      <Suspense fallback={<SectionFallback />}>
        <ImpactStats />
        <FeaturedWork />
        <About />
        <OrgLogos />
        <HomeHighlights />
        <LearningNow />
        <section aria-labelledby="moments-heading" className="pb-16 md:pb-20">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <h2 id="moments-heading" className="mb-8 text-3xl font-bold md:text-4xl">Moments</h2>
            <AchievementSlider />
          </div>
        </section>
        <Contact />
      </Suspense>
    </>
  );
};

export default Home;
