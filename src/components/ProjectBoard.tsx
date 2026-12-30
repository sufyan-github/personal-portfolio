import { useState } from "react";
import { BrainCircuit, CircuitBoard, Cpu, Globe, HeartHandshake, NotebookText, Smartphone, type LucideIcon } from "lucide-react";
import { DetailDialog, type Detail } from "@/components/DetailDialog";
import { Button } from "@/components/ui/button";
import demoTrafficImage from "@/assets/demo-traffic.jpg";

export interface Project {
  id: string;
  title: string;
  description: string;
  impact?: string[];
  /** Short facts shown only in the dialog. */
  details?: string[];
  technologies: string[];
  project_type: string;
  year: string;
  role?: string;
  featured: boolean;
  github_url?: string | null;
  demo_url?: string | null;
  image_url?: string | null;
}

const ICONS: Record<string, LucideIcon> = {
  "AI/ML": BrainCircuit, IoT: CircuitBoard, Hardware: Cpu, "Web Development": Globe,
  "Mobile Development": Smartphone, Community: HeartHandshake, Publication: NotebookText,
};

const picture = (project: Project) => project.image_url || (project.id === "p01" ? demoTrafficImage : null);
/** Drawn title covers (.svg) only suit the dialog; cards need a real picture. */
const photo = (project: Project) => {
  const src = picture(project);
  return src && !/\.svg($|\?)/.test(src) ? src : null;
};
const real = (url?: string | null) => (url && url !== "#" ? url : null);

function toDetail(project: Project): Detail {
  const live = real(project.demo_url);
  const code = real(project.github_url);
  return {
    title: project.title,
    meta: [project.role, project.year].filter(Boolean).join(", "),
    image: picture(project),
    body: project.description,
    points: [...(project.details ?? []), ...(project.impact ?? [])],
    tags: project.technologies,
    links: [
      ...(live ? [{ label: "Open live site", href: live, kind: "live" as const }] : []),
      ...(code ? [{ label: "View code", href: code, kind: "code" as const }] : []),
    ],
  };
}

interface Props {
  projects: Project[];
  /** How many picture cards to show large; everything else becomes a small tile. */
  large?: number;
  /** Tiles shown before "Show all". */
  tiles?: number;
}

/** Quiet cards: picture, name, role. Everything else waits in the dialog. */
export function ProjectBoard({ projects, large = 6, tiles = 8 }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);

  const big = projects.filter(photo).slice(0, large);
  const small = projects.filter((project) => !big.includes(project));
  const shown = all ? small : small.slice(0, tiles);
  const order = [...big, ...small];
  const step = (by: number) => setOpen((at) => (at === null ? at : (at + by + order.length) % order.length));

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {big.map((project, index) => (
          <li key={project.id}>
            <button type="button" aria-haspopup="dialog" onClick={() => setOpen(index)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring">
              <img src={photo(project)!} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 grid gap-0.5 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-5 pt-16 text-white">
                <span className="text-lg font-bold leading-snug sm:text-xl">{project.title}</span>
                <span className="text-sm font-semibold text-white/85">{project.role ?? project.project_type}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {shown.length > 0 && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((project, index) => {
            const Icon = ICONS[project.project_type] ?? Globe;
            return (
              <li key={project.id}>
                <button type="button" aria-haspopup="dialog" onClick={() => setOpen(big.length + index)} className="flex h-full w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring">
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-primary text-primary-foreground">
                    {project.id === "p14" ? <img src="/logos/kaj.png" alt="" className="h-full w-full object-cover" /> : <Icon className="h-6 w-6" aria-hidden="true" />}
                  </span>
                  <span className="grid min-w-0 gap-0.5">
                    <span className="line-clamp-2 text-[15px] font-bold leading-tight">{project.title.split(" — ")[0]}</span>
                    <span className="truncate text-[13px] text-muted-foreground">{/in development|ongoing/i.test(project.year) ? "Ongoing" : project.project_type}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {small.length > tiles && (
        <div className="mt-6 text-center">
          <Button variant="outline" onClick={() => setAll((value) => !value)} aria-expanded={all}>
            {all ? "Show fewer" : `Show all ${projects.length} projects`}
          </Button>
        </div>
      )}
      <DetailDialog
        detail={open === null || !order[open] ? null : toDetail(order[open])}
        onClose={() => setOpen(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </>
  );
}

export default ProjectBoard;
