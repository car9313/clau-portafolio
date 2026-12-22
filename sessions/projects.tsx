import Link from "next/link";
import { ArrowRight } from "lucide-react";

import SectionTitle from "@/components/section-title";
import { ProjectRow } from "@/components/project-row";
import { Button } from "@/components/ui/button";
import { featuredProjects, projects } from "@/data/projects";

/**
 * Selección curada de expedientes. La pila sticky de folios funciona con una
 * lista corta; el catálogo completo, con filtros, vive en `/proyectos`.
 */
const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-container py-16 sm:pt-24 sm:pb-14"
    >
      <SectionTitle
        id="projects-title"
        titlePart1="Proyectos"
        titlePart2="Destacados"
        description="Una selección de los proyectos más representativos. El catálogo completo permite filtrar por contexto, estado y tecnología."
      />

      <div className="[&>*+*]:mt-6 lg:[&>*+*]:mt-10">
        {featuredProjects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          {featuredProjects.length} de {projects.length} expedientes destacados.
          Los proyectos personales incluyen repositorio público, pruebas y
          accesibilidad; los de empresa, su stack y decisiones con el código
          privado.
        </p>
        <Button asChild>
          <Link href="/proyectos">
            Ver todos los proyectos ({projects.length})
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default Projects;
