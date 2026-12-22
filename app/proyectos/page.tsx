import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/projects-explorer";
import { featuredProjectIds, featuredProjects, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Todos los proyectos",
  description:
    "Catálogo completo de proyectos personales, open source y de empresa: filtra por contexto, estado y tecnología.",
  alternates: { canonical: "/proyectos" },
};

const featuredIds = new Set<string>(featuredProjectIds);
const orderedProjects = [
  ...featuredProjects,
  ...projects.filter((project) => !featuredIds.has(project.id)),
];

export default function ProyectosPage() {
  return (
    <main
      id="main"
      className="section-container max-w-6xl pt-28 pb-28 sm:pb-20 lg:pb-16"
    >
      <header>
        <p className="data-label">Catálogo completo</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
          Todos los proyectos
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Los {projects.length} expedientes del portafolio, con los destacados
          primero. Filtra por contexto, estado o tecnología; cada tarjeta abre
          el expediente completo.
        </p>
      </header>

      <div className="mt-8">
        <ProjectsExplorer projects={orderedProjects} />
      </div>

      <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
        Cada cifra citada existe en el repositorio o la documentación de su
        proyecto; el código de los proyectos de empresa es privado.
      </p>
    </main>
  );
}
