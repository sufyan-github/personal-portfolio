import { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navigation from "@/components/Navigation";
import ProfessionalBackground from "@/components/ProfessionalBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { useContent } from "@/lib/contentClient";
import settingsFallback from "@/data/site_settings.json";
import SiteFooter from "./SiteFooter";
import ScrollManager from "./ScrollManager";

const Analytics = lazy(() => import("@/components/Analytics"));
const PortfolioChatbot = lazy(() =>
  import("@/components/PortfolioChatbot").then((m) => ({ default: m.PortfolioChatbot })),
);

export const PageFallback = () => <div className="min-h-[60vh]" role="status" aria-label="Loading page" />;

/** Everything every public page shares: menu, background, footer, assistant. */
export function SiteLayout() {
  const { value: settings } = useContent("site_settings", settingsFallback);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {settings.animatedBackground && <ProfessionalBackground />}
      <ScrollProgress />
      <ScrollManager />

      <div className="relative z-10">
        <Navigation />
        <main id="main" tabIndex={-1}>
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <SiteFooter />
      </div>

      <Suspense fallback={null}>
        {settings.analyticsEnabled && <Analytics />}
        {settings.assistantEnabled && <PortfolioChatbot />}
      </Suspense>
      <BackToTop />
    </div>
  );
}

export default SiteLayout;
