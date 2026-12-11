import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Flag,
  Github,
  Lightbulb,
} from "lucide-react";

import { ProjectGallery } from "@/components/project-gallery";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  contextConfig,
  statusConfig,
  techCategoryConfig,
  techCategoryOrder,
} from "@/lib/project-meta";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return { title: "Proyecto no encontrado" };

  return {
    title: `${project.title} · Expediente`,
    description: project.description,
    alternates: { canonical: `/proyectos/${project.id}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  const status = statusConfig[project.status];
  const context = contextConfig[project.context];
  const others = projects.filter((item) => item.id !== project.id);

  return (
    <main id="main" className="min-h-screen w-full">
      <article className="section-container max-w-4xl pt-28 pb-28 sm:pb-20 lg:pb-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 rounded-sm font-mono text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Todos los proyectos
        </Link>

        <header className="mt-6">
          <p className="data-label flex flex-wrap items-center gap-x-2">
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>{project.duration}</span>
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
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {project.description}
          </p>
        </header>

        <div className="mt-10">
          <ProjectGallery images={project.images} title={project.title} />
        </div>

        <p className="mt-10 max-w-2xl leading-relaxed text-foreground/90 text-pretty">
          {project.fullDescription}
        </p>

        {project.impact.length > 0 && (
          <section aria-labelledby="impacto-title" className="mt-12">
            <h2
              id="impacto-title"
              className="font-mono text-sm font-semibold text-muted-foreground"
            >
              Impacto verificado
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.impact.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-card p-4 text-sm leading-relaxed text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="caracteristicas-title" className="mt-12">
          <h2
            id="caracteristicas-title"
            className="font-mono text-sm font-semibold text-muted-foreground"
          >
            Características
          </h2>
          <ul className="mt-4 space-y-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </section>

        {project.challenges.length > 0 && (
          <section aria-labelledby="retos-title" className="mt-12">
            <h2
              id="retos-title"
              className="font-mono text-sm font-semibold text-muted-foreground"
            >
              Retos superados
            </h2>
            <ul className="mt-4 space-y-3">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  <Flag className="mt-1 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                  {challenge}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.learnings.length > 0 && (
          <section aria-labelledby="aprendizajes-title" className="mt-12">
            <h2
              id="aprendizajes-title"
              className="font-mono text-sm font-semibold text-muted-foreground"
            >
              Aprendizajes
            </h2>
            <ul className="mt-4 space-y-4">
              {project.learnings.map((learning) => (
                <li
                  key={learning}
                  className="border-l-2 border-primary bg-card/60 py-2 pl-4 pr-2"
                >
                  <p className="text-base leading-relaxed text-foreground text-pretty">
                    {learning}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="stack-title" className="mt-12">
          <h2
            id="stack-title"
            className="font-mono text-sm font-semibold text-muted-foreground"
          >
            Stack tecnológico
          </h2>
          <div className="mt-4 space-y-4">
            {techCategoryOrder.map((category) => {
              const techs = project.technologies.filter(
                (tech) => tech.category === category,
              );
              if (techs.length === 0) return null;
              const config = techCategoryConfig[category];
              return (
                <div key={category} className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "w-32 shrink-0 rounded-full px-2.5 py-0.5 text-center font-mono text-xs",
                      config.className,
                    )}
                  >
                    {config.label}
                  </span>
                  {techs.map((tech) => (
                    <span
                      key={tech.name}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-secondary-foreground"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        </section>

        <footer className="mt-12 border-t border-border pt-8">
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <Button variant="outline" asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Repositorio de ${project.title} en GitHub (abre en una pestaña nueva)`}
                >
                  <Github className="size-4" aria-hidden="true" />
                  Ver código
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </Button>
            )}
            {project.demoUrl && (
              <Button asChild>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Demo de ${project.title} (abre en una pestaña nueva)`}
                >
                  Ver demo
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </Button>
            )}
            <Button variant="ghost" asChild>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Sobre ${project.title}`)}`}>
                <Lightbulb className="size-4" aria-hidden="true" />
                Hablemos de este proyecto
              </a>
            </Button>
          </div>

          {others.length > 0 && (
            <p className="mt-8 font-mono text-sm text-muted-foreground">
              Siguiente expediente:{" "}
              <Link
                href={`/proyectos/${others[0].id}`}
                className="text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {others[0].title}
              </Link>
            </p>
          )}
        </footer>
      </article>
    </main>
  );
}
