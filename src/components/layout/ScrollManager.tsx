import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { locateSection } from "@/lib/siteMap";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * - Opens each new page at the top.
 * - Scrolls to "#section" once that section has rendered (sections load lazily).
 * - Sends old one-page links such as "/#skills" to the page that now holds them.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  // Jumps within the page being read animate; arriving from another page jumps
  // straight to the section, as a browser does with an anchor link.
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const section = locateSection(id);
    if (section && (section.path !== pathname || section.id !== id)) {
      navigate(section.id === "home" ? section.path : `${section.path}#${section.id}`, { replace: true });
      return;
    }

    // Poll with timers rather than animation frames: frames pause in tabs
    // that are not being drawn, which left redirected links unscrolled.
    let timer = 0;
    const started = Date.now();
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: "start", behavior: samePage && !prefersReducedMotion() ? "smooth" : "auto" });
        return;
      }
      if (Date.now() - started < 5000) timer = window.setTimeout(tryScroll, 100);
    };
    timer = window.setTimeout(tryScroll, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, navigate]);

  return null;
}

export default ScrollManager;
