import Link from "next/link";
import { ChevronRight, ExternalLink, Github, MonitorPlay } from "lucide-react";

import { ProjectImage } from "@/components/project-image";
import { cn } from "@/lib/utils";
import { contextConfig, statusConfig } from "@/lib/project-meta";
import type { Project } from "@/types/project";

/**
 * Tarjeta compacta del catálogo `/proyectos`. A diferencia de `ProjectRow`
 * (pila sticky para los destacados de la home), aquí el objetivo es escanear
 * y comparar varios proyectos en una rejilla que cambia con los filtros.
 */
export function ProjectCard({ project }: { project: Project }) {
  const status = statusConfig[project.status];
  const context = contextConfig[project.context];
  const cover = project.images[0];

  return (
    <article
      aria-labelledby={`project-card-${project.id}-title`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-md transition-colors duration-200 hover:border-primary/40"
    >
      <Link
        href={`/proyectos/${project.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-video overflow-hidden border-b border-border bg-muted"
      >
        <ProjectImage
          src={cover}
          alt=""
          fallbackLabel="Sin vista previa"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="data-label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono tabular-nums">{project.year}</span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              status.className,
            )}
          >
            {status.label}
          </span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              context.className,
            )}
          >
            {context.label}
          </span>
        </p>

        <h3
          id={`project-card-${project.id}-title`}
          className="mt-2 text-xl font-bold tracking-tight text-balance"
        >
          <Link
            href={`/proyectos/${project.id}`}
            className="rounded-sm underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          {project.description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`Tecnologías de ${project.title}`}
        >
          {project.technologies.slice(0, 5).map((tech) => (
            <li
              key={tech.name}
              className="rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-xs text-secondary-foreground"
            >
              {tech.name}
            </li>
          ))}
          {project.technologies.length > 5 && (
            <li className="rounded-full px-2 py-0.5 font-mono text-xs text-muted-foreground">
              +{project.technologies.length - 5} más
            </li>
          )}
        </ul>

        {project.impact[0] && (
          <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-medium leading-snug text-foreground">
            {project.impact[0]}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
          <Link
            href={`/proyectos/${project.id}`}
            className="inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Ver expediente
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <Github className="size-4" aria-hidden="true" />
              Código
              <ExternalLink className="size-3" aria-hidden="true" />
              <span className="sr-only">(abre en una pestaña nueva)</span>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <MonitorPlay className="size-4" aria-hidden="true" />
              Demo
              <span className="sr-only">(abre en una pestaña nueva)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
