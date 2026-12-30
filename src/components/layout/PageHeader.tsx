import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  eyebrow?: string;
  title: string;
  intro: string;
  /** In-page links shown as a sticky table of contents. */
  contents?: { id: string; label: string }[];
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, intro, contents, actions }: Props) {
  return (
    <>
      <header className="page-head relative overflow-hidden pt-28 pb-32 sm:pb-40 lg:pt-32">
        <div className="page-hills" aria-hidden="true" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-5xl text-center">
          {eyebrow && <p className="text-xs font-semibold  text-primary mb-3">{eyebrow}</p>}
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">{title}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{intro}</p>
          {actions && <div className="mt-6 flex justify-center [&>div]:justify-center">{actions}</div>}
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
