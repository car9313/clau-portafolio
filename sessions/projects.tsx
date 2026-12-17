import SectionTitle from "@/components/section-title";
import { ProjectRow } from "@/components/project-row";
import { projects } from "@/data/projects";

/**
 * Índice de expedientes. La versión anterior (grid de tarjetas + modal +
 * scroll infinito) escondía lo mejor de cada proyecto tras dos clics y
 * paginaba una lista de 2 elementos. Aquí cada proyecto muestra desde el
 * índice su métrica estrella, su stack y su estado; el detalle vive en
 * `/proyectos/[id]`.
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
        eyebrow="01 — Expedientes"
        titlePart1="Proyectos"
        titlePart2="Destacados"
        description="Proyectos reales, no demos de tutorial: cada folio se queda en la mesa mientras el siguiente lo cubre, y todos traen su repositorio, sus pruebas y las decisiones que los sostienen."
      />

      <div className="[&>*+*]:mt-6 lg:[&>*+*]:mt-10">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>

      <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
        {projects.length} expedientes publicados. Cada cifra citada existe en
        su repositorio.
      </p>
    </section>
  );
};

export default Projects;
