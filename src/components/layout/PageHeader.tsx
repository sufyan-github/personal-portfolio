import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

/** A real photo from the work each page is about. */
const PHOTOS: Record<string, string> = {
  "/research": "/gallery/ruet-ml-session-1.jpg",
  "/projects": "/projects/nexus.jpg",
  "/cv": "/gallery/vu-ml-workshop-3.jpg",
  "/activities": "/gallery/tree-plantation-4.jpg",
};

interface Props {
  eyebrow?: string;
  title: string;
  intro: string;
  /** In-page links shown as a sticky table of contents. */
  contents?: { id: string; label: string }[];
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, intro, contents, actions }: Props) {
  const photo = PHOTOS[useLocation().pathname];
  return (
    <>
      <header className="dark relative isolate mt-16 overflow-hidden bg-[hsl(var(--band))] py-8 text-foreground sm:py-10">
        {photo && <img src={photo} alt="" className="hero-scene is-on" />}
        <div className="hero-shade" aria-hidden="true" />
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          {eyebrow && <p className="text-xs font-semibold text-primary mb-1">{eyebrow}</p>}
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-2">{title}</h1>
          <p className="text-lg text-foreground/90 max-w-2xl leading-relaxed">{intro}</p>
          {actions && <div className="mt-5 flex">{actions}</div>}
        </div>
      </header>
      {contents && contents.length > 1 && (
        <nav
          aria-label="On this page"
          className="sticky top-16 z-40 border-y border-border bg-background/90 backdrop-blur-lg"
        >
          <ul className="container mx-auto px-4 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {contents.map((item) => (
              <li key={item.id} className="shrink-0">
                <Link
                  to={{ hash: `#${item.id}` }}
                  className="block rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

export default PageHeader;
