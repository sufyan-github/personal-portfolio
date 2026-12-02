import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Code2, GraduationCap, ShieldCheck } from "lucide-react";
import { useContent } from "@/lib/contentClient";
import publicationsFallback from "@/data/publications.json";
import projectsFallback from "@/data/projects.json";
import timelineFallback from "@/data/timeline.json";

interface Publication { title: string; conference: string; year: string; type: string }
interface Project { id: string; title: string; description: string; year: string; featured: boolean; project_type: string }
interface Milestone { year: string; title: string; org: string }

const firstSentence = (text: string) => {
  const match = text.match(/^.*?[.!?](\s|$)/);
  return (match ? match[0] : text).trim();
};

const cardClass =
  "group flex h-full flex-col rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-primary/50";

function MoreLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary hover:underline underline-offset-4">
      {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

/** Home-page summary: latest research, thesis, two projects and recent milestones. */
export function HomeHighlights() {
  const { value: publications } = useContent<Publication[]>("publications", publicationsFallback as Publication[]);
  const { value: projects } = useContent<Project[]>("projects", projectsFallback as Project[]);
  const { value: timeline } = useContent<Milestone[]>("timeline", timelineFallback as Milestone[]);

  const latest = publications[0];
  // The thesis has its own card, so pick the first two other featured projects.
  const featured = projects.filter((project) => project.featured && !/thesis/i.test(project.year)).slice(0, 2);
  const milestones = [...timeline].reverse().slice(0, 3);

  return (
    <section id="highlights" className="py-12 md:py-20" aria-labelledby="highlights-heading">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="mb-10 text-center">
          <h2 id="highlights-heading" className="text-3xl md:text-4xl font-bold font-display gradient-text mb-3">Highlights</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A short tour. Each card opens the page with the full details.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest && (
            <article className={cardClass}>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Research
              </p>
              <h3 className="text-lg font-semibold leading-snug mb-2">{latest.title}</h3>
              <p className="text-sm text-muted-foreground">
                {latest.type} · {latest.conference} · {latest.year}
              </p>
              <p className="text-sm text-muted-foreground mt-3">
                {publications.length} {publications.length === 1 ? "publication" : "publications and abstracts"} in total.
              </p>
              <MoreLink to="/research">All research</MoreLink>
            </article>
          )}

          <article className={cardClass}>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Undergraduate thesis
            </p>
            <h3 className="text-lg font-semibold leading-snug mb-2">CNN-BiLSTM intrusion detection with adversarial defense and SHAP explainability</h3>
            <p className="text-sm text-muted-foreground">Supervised by Md. Azmain Yakin Srizon, Department of CSE, RUET.</p>
            <MoreLink to="/research#thesis">About the thesis</MoreLink>
          </article>

          <article className={`${cardClass} md:col-span-2 lg:col-span-1`}>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Code2 className="h-4 w-4" aria-hidden="true" /> Selected projects
            </p>
            <ul className="space-y-4">
              {featured.map((project) => (
                <li key={project.id}>
                  <h3 className="font-semibold leading-snug">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{firstSentence(project.description)}</p>
                </li>
              ))}
            </ul>
            <MoreLink to="/projects">All projects</MoreLink>
          </article>
        </div>

        {milestones.length > 0 && (
          <div className="mt-6 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="inline-flex items-center gap-2 font-semibold">
                <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" /> Recent milestones
              </h3>
              <Link to="/cv" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4">
                Full CV <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {milestones.map((item) => (
                <li key={`${item.year}-${item.title}`} className="border-l-2 border-primary/40 pl-4">
                  <p className="text-xs font-semibold text-primary">{item.year}</p>
                  <p className="font-medium leading-snug mt-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.org}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}

export default HomeHighlights;
