import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useContent } from "@/lib/contentClient";
import { DEFAULT_MENU, resolveMenuHref } from "@/lib/siteMap";
import navData from "@/data/navigation.json";

type NavItem = { name: string; href: string };

type NavConfig = {
  siteTitle?: string;
  items?: NavItem[];
  enableActiveHighlight?: boolean;
};

/**
 * Menu items come from the "navigation" content (editable in admin).
 * Page routes ("/cv") and page anchors ("/#contact") are used as they are.
 * The old one-page menu used "#section" links only; if that is all the
 * content holds, the default page menu is shown instead.
 */
function menuItems(cfg: NavConfig): NavItem[] {
  const configured = (cfg.items ?? []).filter((item) => item?.name && item?.href);
  const hasRoutes = configured.some((item) => item.href.startsWith("/"));
  const source = hasRoutes ? configured : DEFAULT_MENU;
  const seen = new Set<string>();
  return source
    .map((item) => ({ name: item.name, href: resolveMenuHref(item.href) }))
    .filter((item) => (seen.has(item.href) ? false : (seen.add(item.href), true)));
}

const Navigation: React.FC = () => {
  const { value: cfg } = useContent<NavConfig>("navigation", navData as NavConfig);
  const { pathname, hash } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const items = menuItems(cfg);
  const highlight = cfg.enableActiveHighlight !== false;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setIsMobileMenuOpen(false), [pathname, hash]);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : original || "";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        document.querySelector<HTMLButtonElement>('[aria-controls="primary-mobile-menu"]')?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  // A page link is active on that page; an anchor link only when its anchor is open.
  const isActive = (href: string) => {
    if (!highlight) return false;
    const [path, anchor] = href.split("#");
    if (anchor) return pathname === (path || "/") && hash === `#${anchor}`;
    return pathname === path && !items.some((item) => item.href === `${pathname}${hash}` && hash);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-lg border-b border-border"
          : "bg-background/60 backdrop-blur-md border-b border-transparent"
      }`}
      aria-label="Primary"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] bg-primary text-primary-foreground px-3 py-1 rounded"
      >
        Skip to content
      </a>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Md. Abu Sufyan — home">
            <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-foreground">
              Md. Abu Sufyan
            </span>
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full bg-muted p-1">
            {items.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={`relative block px-3 xl:px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      active ? "bg-[hsl(var(--band))] text-[hsl(var(--band-foreground))]" : "text-foreground/80 hover:bg-background hover:text-foreground"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <Button
              aria-expanded={isMobileMenuOpen}
              aria-controls="primary-mobile-menu"
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="lg:hidden border border-border rounded-md"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">{isMobileMenuOpen ? "Close" : "Open"} menu</span>
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            id="primary-mobile-menu"
            className="lg:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg"
          >
            <ul className="px-4 py-4 grid grid-cols-2 gap-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block w-full py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                        active ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
