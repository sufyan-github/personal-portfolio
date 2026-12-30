import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import projectsFallback from "@/data/projects.json";
import { useContent } from "@/lib/contentClient";

interface Project {
  id: string; title: string; description: string; year: string; role?: string;
  image_url?: string | null; github_url?: string | null; featured: boolean;
}

/** The home page leads with these, in this order; other projects live on /projects. */
const LEAD = ["p17", "p10", "p18", "p19", "p16", "p20"];
const SOON = ["p21", "p14"];

export function FeaturedWork() {
  const { value: projects } = useContent<Project[]>("projects", projectsFallback as Project[]);
  const pick = (ids: string[]) => ids.map((id) => projects.find((project) => project.id === id)).filter(Boolean) as Project[];
  const lead = pick(LEAD);
  const cards = lead.length >= 3 ? lead : projects.filter((project) => project.featured).slice(0, 6);

  return (
    <section id="work" aria-labelledby="work-heading" className="bg-[hsl(var(--band))] text-[hsl(var(--band-foreground))] py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <h2 id="work-heading" className="text-3xl md:text-4xl font-bold">Featured projects</h2>
          <Link to="/projects" className="group inline-flex min-h-[44px] items-center gap-2 font-semibold">
            All projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((project) => (
            <article key={project.id} className="group flex flex-col rounded-3xl bg-card p-2.5 pb-6 text-card-foreground transition-transform duration-300 hover:-translate-y-1.5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <img src={project.image_url || "/placeholder.svg"} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 px-3 pt-4">
                <p className="text-sm font-bold text-primary">{project.role ? `${project.role}, ` : ""}{project.year}</p>
                <h3 className="text-xl font-bold leading-snug">{project.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
                {project.github_url && (
                  <a href={project.github_url} target="_blank" rel="noreferrer" className="mt-auto inline-flex min-h-[44px] items-end text-sm font-bold underline-offset-4 hover:underline">
                    View code<span className="sr-only"> for {project.title}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {pick(SOON).map((project) => (
            <article key={project.id} className="rounded-3xl border border-white/25 p-6 transition-colors hover:bg-white/5">
              <p className="text-sm font-bold">{project.year}</p>
              <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed opacity-85">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedWork;
