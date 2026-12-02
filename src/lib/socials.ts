import type { ComponentType } from "react";
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { SiGooglescholar, SiIeee, SiOrcid, SiResearchgate } from "react-icons/si";

// Profile links are edited in the admin panel under Hero → Socials.
// The "type" field picks the icon; unknown types fall back to a link icon.
export type SocialType =
  | "email"
  | "linkedin"
  | "github"
  | "scholar"
  | "orcid"
  | "researchgate"
  | "ieee"
  | "custom";

export interface Social {
  label: string;
  type: SocialType | string;
  href: string;
}

/** Research identity links, shown together in the research section. */
export const ACADEMIC_TYPES: readonly string[] = ["scholar", "orcid", "researchgate", "ieee"];

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  scholar: SiGooglescholar,
  orcid: SiOrcid,
  researchgate: SiResearchgate,
  ieee: SiIeee,
};

export const socialIcon = (type: string) => ICONS[type] ?? ExternalLink;

export const socialHref = (social: Social) =>
  social.type === "email" && !social.href.startsWith("mailto:") ? `mailto:${social.href}` : social.href;

export const isExternal = (social: Social) => social.type !== "email";
