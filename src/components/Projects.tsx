import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Calendar, Tag } from "lucide-react";
import demoTrafficImage from "@/assets/demo-traffic.jpg";
import projectsData from "@/data/projects.json";
import { useContent } from "@/lib/contentClient";
import { PhoneClamp } from "@/components/ui/phone-fold";

interface Project {
  id: string;
  title: string;
  description: string;
  impact?: string[];
  technologies: string[];
  project_type: string;
  year: string;
  role?: string;
  featured: boolean;
  github_url?: string | null;
  demo_url?: string | null;
  image_url?: string | null;
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "AI/ML":
      return "bg-primary/20 text-primary border-primary/50";
    case "Research":
      return "bg-muted text-foreground border-border";
    case "Mobile":
    case "Mobile Development":
      return "bg-muted text-foreground border-border";
    case "IoT & Hardware":
      return "bg-muted text-foreground border-border";
    case "Web Development":
      return "bg-muted text-foreground border-border";
    default:
      return "bg-muted/20 text-muted-foreground border-border";
  }
};

const PHONE_LIMIT = 6;

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>("all");
  // Phones show the first few cards; the rest are one tap away.
  const [showAll, setShowAll] = useState(false);
  const { value: projectsList } = useContent<Project[]>("projects", projectsData as Project[]);

  const projects = useMemo(() => {
    return projectsList.map(project => {
      // Use imported assets for fixed IDs if they exist
      let image = project.image_url;
      if (project.id === "p01" && !image) image = demoTrafficImage;
      
      return {
        ...project,
        image_url: image || "/placeholder.svg"
      };
    });
  }, [projectsList]);

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.project_type === filter);

  const projectTypes = ["all", ...Array.from(new Set(projects.map(p => p.project_type)))];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="py-12 md:py-20 bg-gradient-secondary relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, delay: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 font-display">
            <span className="text-foreground">
              Featured Projects
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Work I led or built, newest first. Student projects follow.
          </p>
        </motion.div>

        {/* Filter Tags */}
        <motion.div 
          className="flex gap-2 mb-8 md:mb-12 overflow-x-auto md:overflow-visible md:flex-wrap md:justify-center -mx-4 px-4 md:mx-0 md:px-0 pb-1 [scrollbar-width:none]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {projectTypes.map((type) => (
            <motion.div
              key={type}
              className="shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={filter === type ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(type)}
                className={filter === type ? "bg-primary border-0 shadow-lg" : "border-primary/30 hover:border-primary"}
              >
                {type === "all" ? "All Projects" : type}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-5 md:gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={!showAll && index >= PHONE_LIMIT ? "max-md:hidden" : undefined}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className={`group overflow-hidden bg-card/80 backdrop-blur-xl border hover:border-primary/60 transition-all duration-300 h-full ${
                project.featured ? "ring-2 ring-primary/30" : "border-primary/20"
              }`}>
                {/* Project Image */}
                {project.image_url && (
                  <div className="relative w-full aspect-[25/14] lg:aspect-auto lg:h-56 overflow-hidden bg-muted">
                    <motion.img 
                      src={project.image_url} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.5 }}
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg";
                      }}
                    />
                    {project.featured && (
                      <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground border-0">
                          Featured
                        </Badge>
                      </motion.div>
                    )}
                  </div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                        <Badge variant="outline" className={`${getTypeColor(project.project_type)} border-2`}>
                          <Tag className="h-3 w-3 mr-1" />
                          {project.project_type}
                        </Badge>
                        {project.role && <span className="font-semibold">{project.role}</span>}
                        <span className="flex items-center text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          {project.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="mb-4">
                    <PhoneClamp text={project.description} className="text-muted-foreground leading-relaxed text-sm sm:text-base" />
                  </div>

                  {/* Impact metrics */}
                  {project.impact && project.impact.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.impact.map((m, i) => (
                        <span
                          key={`${project.id}-impact-${i}`}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/30"
                        >
                          ✓ {m}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-5 md:mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={`${project.id}-tech-${techIndex}`}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge
                          variant="secondary"
                          className="text-xs bg-secondary text-secondary-foreground font-medium backdrop-blur-sm hover:bg-secondary/40 transition-colors border border-secondary/30"
                        >
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.github_url && project.github_url !== "#" && (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="border border-primary/40 hover:border-primary hover:bg-primary/20"
                        >
                          <a href={project.github_url} target="_blank" rel="noreferrer">
                            <Github className="h-4 w-4 mr-2" /> Code
                          </a>
                        </Button>
                      </motion.div>
                    )}

                    {project.demo_url && project.demo_url !== "#" && (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          asChild
                          size="sm"
                          className="bg-primary text-primary-foreground hover:shadow-lg border-0"
                        >
                          <a href={project.demo_url} target="_blank" rel="noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" /> Live Demo
                          </a>
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {!showAll && filteredProjects.length > PHONE_LIMIT && (
          <div className="mt-6 text-center md:hidden">
            <Button variant="outline" onClick={() => setShowAll(true)} className="min-h-[44px] border-primary/40">
              Show all {filteredProjects.length} projects
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
