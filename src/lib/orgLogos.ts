/** Real logos by organisation name. Used when the saved content has no logo,
 *  or still points at the old generic picture. */
const LOGOS: [RegExp, string][] = [
  [/scalius/i, "/logos/scalius.png"],
  [/computer council|\bBCC\b/i, "/logos/bcc.png"],
  [/brain ?station/i, "/logos/bs23.png"],
  [/jaago/i, "/logos/jaago.png"],
  [/artificial intelligence bangladesh|\bAI Bangladesh\b/i, "/logos/aibd.jpg"],
  [/youth for care/i, "/logos/yfc.png"],
  [/earth/i, "/logos/earth.png"],
  [/iot club/i, "/logos/ric.png"],
  [/nexus/i, "/logos/nexus.png"],
  [/ecotech/i, "/logos/eco.png"],
  [/\bIID\b|institute (for|of) inform/i, "/logos/iid.png"],
  [/futurenation/i, "/logos/fn.png"],
  [/volunteer for bangladesh|\bVBD\b/i, "/logos/vbd.png"],
  [/aachol/i, "/logos/aachol.png"],
  [/^RUET( CSE)?\b(?!.*(society|computing))|rajshahi university of engineering/i, "/logos/ruet.png"],
];
const GENERIC = /research\.jpeg$/;

export function orgLogo(name: string, saved?: string | null): string {
  const known = LOGOS.find(([pattern]) => pattern.test(name));
  if (known) return known[1];
  return saved && !GENERIC.test(saved) ? saved : "";
}

export const orgInitials = (name: string) =>
  name.replace(/\(.*?\)/g, "").split(/[\s·,—-]+/).filter((word) => /^[A-Z0-9]/.test(word)).map((word) => word[0]).slice(0, 2).join("");
