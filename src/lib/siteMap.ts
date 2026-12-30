// Where every page and section lives. Used by the menu, the footer, the
// section rail, the sitemap page and the redirect for old "#section" links.

export interface PageInfo {
  path: string;
  label: string;
  description: string;
}

export interface SectionInfo {
  id: string;
  label: string;
  path: string;
}

export const PAGES: PageInfo[] = [
  { path: "/", label: "Home", description: "Introduction, highlights and contact." },
  { path: "/research", label: "Research", description: "Publications, thesis, research interests and lab." },
  { path: "/projects", label: "Projects", description: "Software, AI and IoT projects, plus coding activity." },
  { path: "/cv", label: "CV", description: "Education, experience, leadership, skills and certificates." },
  { path: "/activities", label: "Activities", description: "Dated milestones and events, community work, memberships and recommendations." },
];

/** Default menu: the pages, then a jump to the contact form. */
export const DEFAULT_MENU = [
  ...PAGES.map(({ path, label }) => ({ name: label, href: path })),
  { name: "Skills", href: "/cv#skills" },
  { name: "Certificates", href: "/cv#certifications" },
  { name: "Contact", href: "/#contact" },
];

// Section anchors, in page order. Each id must match an element id on that page.
export const SECTIONS: SectionInfo[] = [
  { id: "home", label: "Home", path: "/" },
  { id: "work", label: "Work", path: "/" },
  { id: "about", label: "About", path: "/" },
  { id: "highlights", label: "Highlights", path: "/" },
  { id: "contact", label: "Contact", path: "/" },

  { id: "research", label: "Publications", path: "/research" },
  { id: "thesis", label: "Thesis", path: "/research" },

  { id: "projects", label: "Projects", path: "/projects" },
  { id: "github", label: "GitHub", path: "/projects" },
  { id: "coding", label: "Coding profiles", path: "/projects" },
  { id: "technical-footprint", label: "Footprint", path: "/projects" },

  { id: "academics", label: "Education", path: "/cv" },
  { id: "journey", label: "Journey", path: "/cv" },
  { id: "experience", label: "Experience", path: "/cv" },
  { id: "leadership", label: "Leadership", path: "/cv" },
  { id: "industrial-attachment", label: "Training", path: "/cv" },
  { id: "skills", label: "Skills", path: "/cv" },
  { id: "languages-skills", label: "Languages", path: "/cv" },
  { id: "certifications", label: "Certificates", path: "/cv" },

  { id: "activities", label: "Timeline", path: "/activities" },
  { id: "community", label: "Community", path: "/activities" },
  { id: "memberships", label: "Memberships", path: "/activities" },
  { id: "testimonials", label: "Recommendations", path: "/activities" },
  { id: "blog", label: "Blog", path: "/activities" },
];

// Anchors the old one-page site used that no longer exist under that name.
const ALIASES: Record<string, string> = {
  academic: "academics",
  resume: "academics",
  achievements: "activities",
  gallery: "activities",
  recommendations: "testimonials",
};

export const sectionsForPath = (path: string) => SECTIONS.filter((section) => section.path === path);

/** The page and anchor for an old or current section id, or null if unknown. */
export function locateSection(id: string): SectionInfo | null {
  const target = ALIASES[id] ?? id;
  return SECTIONS.find((section) => section.id === target) ?? null;
}

/** A link to a section, e.g. "skills" → "/cv#skills". */
export function sectionHref(id: string): string {
  const section = locateSection(id);
  if (!section) return `/#${id}`;
  return section.path === "/" && section.id === "home" ? "/" : `${section.path}#${section.id}`;
}

/**
 * Turn a menu href into a route. Accepts "/path", "/path#id" and the old
 * "#id" form, which is resolved to the page that now holds that section.
 */
export function resolveMenuHref(href: string): string {
  if (href.startsWith("#")) return sectionHref(href.slice(1));
  return href;
}
