import Link from "next/link";
import { ChevronRight, ExternalLink, Github, MonitorPlay } from "lucide-react";

import { ProjectImage } from "@/components/project-image";
import { cn } from "@/lib/utils";
import { contextConfig, statusConfig } from "@/lib/project-meta";
import type { Project } from "@/types/project";

/**
 * Fila de índice convertida en folio de expediente. La animación de entrada
 * con stagger (delay = índice × retardo) se eliminó a propósito: era el mismo
 * patrón que en DevBlog hacía que la lista "se desplazara sola" al scrollear.
 * Aquí el movimiento es estructural y ligado al scroll — la pila `.expediente-card`
 * definida en globals.css (solo escritorio, desactivada con reduced-motion) —
 * y el contenido es visible sin JavaScript.
 *
 * `index` solo reserva el peldaño de la pila: cada folio se fija 12px más
 * abajo que el anterior y asoma su canto al quedar tapado.
 */
export function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const status = statusConfig[project.status];
  const context = contextConfig[project.context];
  const cover = project.images[0];

  return (
    <article
      aria-labelledby={`project-${project.id}-title`}
      className="expediente-card group rounded-lg border border-border bg-card shadow-md transition-colors duration-200 hover:border-primary/40"
      style={{ top: `calc(5.5rem + ${index} * 0.875rem)` }}
    >
      <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-[220px_1fr] sm:p-6 lg:grid-cols-[260px_1fr_auto] lg:gap-8 lg:p-8">
        {/* Portada: enlace directo al expediente */}
        <Link
          href={`/proyectos/${project.id}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative order-last aspect-video overflow-hidden rounded-md border border-border bg-muted sm:order-none"
        >
          <ProjectImage
            src={cover}
            alt=""
            fallbackLabel="Sin vista previa"
            sizes="(min-width: 1024px) 260px, (min-width: 640px) 220px, 100vw"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="min-w-0">
          <p className="data-label flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono tabular-nums">{project.year}</span>
            <span>{project.role}</span>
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
            id={`project-${project.id}-title`}
            className="mt-2 font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl"
          >
            <Link
              href={`/proyectos/${project.id}`}
              className="rounded-sm underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
            {project.description}
          </p>

          <ul
            className="mt-4 flex flex-wrap gap-1.5"
            aria-label={`Tecnologías de ${project.title}`}
          >
            {project.technologies.slice(0, 6).map((tech) => (
              <li
                key={tech.name}
                className="rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-xs text-secondary-foreground"
              >
                {tech.name}
              </li>
            ))}
            {project.technologies.length > 6 && (
              <li className="rounded-full px-2 py-0.5 font-mono text-xs text-muted-foreground">
                +{project.technologies.length - 6} en el expediente
              </li>
            )}
          </ul>
        </div>

        {/* Columna de evidencia */}
        <div className="lg:w-64">
          {project.impact[0] && (
            <p className="border-l-2 border-primary pl-3 text-sm font-medium leading-snug text-foreground">
              {project.impact[0]}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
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
      </div>
    </article>
  );
}
