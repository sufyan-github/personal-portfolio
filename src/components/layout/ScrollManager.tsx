import { useEffect } from "react";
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

  useEffect(() => {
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

    let frame = 0;
    const started = Date.now();
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
        return;
      }
      if (Date.now() - started < 4000) frame = requestAnimationFrame(tryScroll);
    };
    frame = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, navigate]);

  return null;
}

export default ScrollManager;
