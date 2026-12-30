import React, { useState } from "react";
import projectsData from "@/data/projects.json";
import { useContent } from "@/lib/contentClient";
import { ProjectBoard, type Project } from "@/components/ProjectBoard";
import { Button } from "@/components/ui/button";

const Projects: React.FC = () => {
  const [filter, setFilter] = useState("all");
  const { value: projects } = useContent<Project[]>("projects", projectsData as Project[]);
  const types = ["all", ...Array.from(new Set(projects.map((project) => project.project_type)))];
  const shown = filter === "all" ? projects : projects.filter((project) => project.project_type === filter);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-10 md:py-14">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="projects-heading" className="sr-only">All projects</h2>
        <div role="group" aria-label="Filter projects" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {types.map((type) => (
            <Button key={type} size="sm" className="shrink-0" variant={filter === type ? "default" : "outline"} aria-pressed={filter === type} onClick={() => setFilter(type)}>
              {type === "all" ? `All ${projects.length}` : type}
            </Button>
          ))}
        </div>
        <ProjectBoard key={filter} projects={shown} large={9} tiles={40} />
      </div>
    </section>
  );
};

export default Projects;
