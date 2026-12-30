import { useState } from "react";
import { ArrowUpRight, Languages, MapPinned } from "lucide-react";
import AchievementSlider from "@/components/AchievementSlider";
import { DetailDialog, type Detail } from "@/components/DetailDialog";
import ProfileLinks from "@/components/ProfileLinks";
import { useContent } from "@/lib/contentClient";
import { orgInitials, orgLogo } from "@/lib/orgLogos";
import type { Social } from "@/lib/socials";
import publicationsFallback from "@/data/publications.json";
import timelineFallback from "@/data/timeline.json";
import learningFallback from "@/data/learning.json";
import heroData from "@/data/hero.json";

interface Publication {
  title: string; authors: string[]; conference: string; year: string; type: string; description: string;
  problem?: string; methodology?: string; impact?: string; keywords?: string[]; paperUrl?: string; scholarUrl?: string;
}
interface Milestone { year: string; title: string; org: string; description?: string }

const THESIS: Detail = {
  title: "CNN-BiLSTM intrusion detection with adversarial defense and SHAP explainability",
  meta: "Undergraduate thesis, RUET CSE, 2026",
  image: "/projects/thesis.png",
  imageContain: true,
  body: "The thesis trains a CNN-BiLSTM network-intrusion detector, attacks it with FGSM, BIM and PGD, and uses SHAP explanations to understand and strengthen it. Supervised by Md. Azmain Yakin Srizon.",
  tags: ["Python", "CNN-BiLSTM", "SHAP", "IBM ART", "CIC-IDS2017"],
};

const cleanOrg = (org: string) => org.replace(/\s*·?\s*CGPA.*$/i, "");
const card = "flex flex-col rounded-3xl border border-border bg-card p-5 sm:p-6";
const row = "flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Mark({ name }: { name: string }) {
  const logo = orgLogo(name);
  return (
    <span className="grid h-14 w-20 shrink-0 place-items-center rounded-xl border border-border bg-white p-1.5 font-bold text-[#2f6a1c]">
      {logo ? <img src={logo} alt="" className="max-h-11 max-w-[68px] object-contain" /> : orgInitials(name)}
    </span>
  );
}

/** Research, thesis, current learning, milestones and photos. Details open in a dialog. */
export function HomeHighlights() {
  const { value: publications } = useContent<Publication[]>("publications", publicationsFallback as Publication[]);
  const { value: timeline } = useContent<Milestone[]>("timeline", timelineFallback as Milestone[]);
  const { value: learning } = useContent("learning", learningFallback);
  const { value: hero } = useContent<{ socials: Social[] }>("hero", heroData as { socials: Social[] });
  const [detail, setDetail] = useState<Detail | null>(null);

  const milestones = [...timeline].reverse().slice(0, 4);
  const scholarly = (hero.socials ?? []).filter((link) => ["scholar", "orcid", "researchgate", "ieee"].includes(link.type));

  const openPaper = (paper: Publication) =>
    setDetail({
      title: paper.title,
      meta: `${paper.type}, ${paper.conference}`,
      body: paper.description,
      points: [paper.problem, paper.methodology, paper.impact].filter(Boolean) as string[],
      tags: paper.keywords,
      links: [
        ...(paper.paperUrl ? [{ label: "Read paper", href: paper.paperUrl }] : []),
        ...(paper.scholarUrl ? [{ label: "Google Scholar", href: paper.scholarUrl }] : []),
      ],
    });

  return (
    <section id="highlights" className="py-12 md:py-16" aria-labelledby="highlights-heading">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="highlights-heading" className="mb-6 text-3xl font-bold md:text-4xl">Highlights</h2>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className={card}>
            <h3 className="mb-2 text-xl font-bold">Research papers</h3>
            <ul className="-mx-2">
              {publications.slice(0, 3).map((paper) => (
                <li key={paper.title}>
                  <button type="button" aria-haspopup="dialog" onClick={() => openPaper(paper)} className={row}>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 font-semibold leading-snug">{paper.title}</span>
                      <span className="text-sm text-muted-foreground">{paper.conference}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <ProfileLinks links={scholarly} variant="icon" className="mt-auto pt-3" />
          </div>

          <button type="button" aria-haspopup="dialog" onClick={() => setDetail(THESIS)} className={`${card} group gap-3 text-left transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}>
            <span className="grid h-40 w-full flex-1 place-items-center rounded-2xl border border-border bg-white p-3">
              <img src="/projects/thesis.png" alt="Pipeline diagram from the thesis" loading="lazy" className="max-h-40 w-full object-contain" />
            </span>
            <span className="text-xl font-bold">Undergraduate thesis</span>
            <span className="text-muted-foreground">Detecting network attacks with AI, then testing how that AI can be fooled.</span>
          </button>

          <div className={card}>
            <h3 className="mb-2 text-xl font-bold">Learning now</h3>
            <ul className="grid flex-1 content-between gap-3">
              {learning.items.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-white p-1.5 text-[#2f6a1c]">
                    {/cloud/i.test(item.title) ? <img src="/logos/aws.svg" alt="AWS" className="max-h-full" /> : /gis/i.test(item.title) ? <MapPinned className="h-6 w-6" aria-hidden="true" /> : <Languages className="h-6 w-6" aria-hidden="true" />}
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug">{item.title}</span>
                    <span className="block text-sm leading-snug text-muted-foreground">{item.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className={card}>
            <h3 className="mb-2 text-xl font-bold">Recent milestones</h3>
            <ol className="-mx-2 grid flex-1 content-between">
              {milestones.map((item) => (
                <li key={`${item.year}-${item.title}`}>
                  <button type="button" aria-haspopup="dialog" className={row} onClick={() => setDetail({ title: item.title, meta: `${cleanOrg(item.org)}, ${item.year}`, body: item.description ?? "" })}>
                    <Mark name={item.org} />
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">{item.title}</span>
                      <span className="block text-sm text-muted-foreground">{cleanOrg(item.org)}, {item.year}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div aria-label="Photos from events" role="group"><AchievementSlider /></div>
        </div>
      </div>
      <DetailDialog detail={detail} onClose={() => setDetail(null)} />
    </section>
  );
}

export default HomeHighlights;
