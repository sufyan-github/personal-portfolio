import projectsFallback from "@/data/projects.json";
import { useContent } from "@/lib/contentClient";
import { ProjectBoard, type Project } from "@/components/ProjectBoard";

/** The home page leads with these; every other project follows in saved order. */
const LEAD = ["p17", "p10", "p18", "p19", "p16", "p20", "p21", "p14"];

export function FeaturedWork() {
  const { value: projects } = useContent<Project[]>("projects", projectsFallback as Project[]);
  const rank = (project: Project) => (LEAD.includes(project.id) ? LEAD.indexOf(project.id) : LEAD.length);
  const ordered = [...projects].sort((a, b) => rank(a) - rank(b));

  return (
    <section id="work" aria-labelledby="work-heading" className="py-12 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="work-heading" className="mb-6 text-3xl font-bold md:text-4xl">Things I have led and built</h2>
        <ProjectBoard projects={ordered} />
      </div>
    </section>
  );
}

export default FeaturedWork;
