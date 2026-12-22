"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Search, X } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { contextConfig, statusConfig } from "@/lib/project-meta";
import { cn } from "@/lib/utils";
import type { Project, ProjectContext, ProjectStatus } from "@/types/project";

type ContextFilter = "all" | ProjectContext;
type StatusFilter = "all" | ProjectStatus;

const CONTEXT_ORDER: ProjectContext[] = [
  "personal",
  "company",
  "open-source",
  "freelance",
];
const STATUS_ORDER: ProjectStatus[] = ["completed", "in-development"];

/** Suscriptores de la query string: la URL es la única fuente de los filtros. */
const locationListeners = new Set<() => void>();

function subscribeToLocation(callback: () => void): () => void {
  locationListeners.add(callback);
  window.addEventListener("popstate", callback);
  // La hidratación usa el snapshot del servidor (""); avisamos en el primer
  // tick para que React vuelva a leer la query real de la URL.
  queueMicrotask(callback);
  return () => {
    locationListeners.delete(callback);
    window.removeEventListener("popstate", callback);
  };
}

function getLocationSearch(): string {
  return window.location.search;
}

/** En servidor y durante la hidratación se muestra el catálogo completo. */
function getServerLocationSearch(): string {
  return "";
}

function setLocationSearch(search: string): void {
  const current = window.location.search.replace(/^\?/, "");
  if (search === current) return;

  const nextUrl = search
    ? `${window.location.pathname}?${search}`
    : window.location.pathname;
  window.history.replaceState(window.history.state, "", nextUrl);
  for (const listener of locationListeners) listener();
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function parseFilters(
  search: string,
  allowedContexts: ProjectContext[],
  allowedStatuses: ProjectStatus[],
  technologies: string[],
) {
  const params = new URLSearchParams(search);
  const rawContext = params.get("contexto");
  const rawStatus = params.get("estado");
  const rawTechnology = params.get("tecnologia");

  return {
    context:
      rawContext && allowedContexts.includes(rawContext as ProjectContext)
        ? (rawContext as ProjectContext)
        : ("all" as ContextFilter),
    status:
      rawStatus && allowedStatuses.includes(rawStatus as ProjectStatus)
        ? (rawStatus as ProjectStatus)
        : ("all" as StatusFilter),
    technology:
      rawTechnology && technologies.includes(rawTechnology)
        ? rawTechnology
        : "all",
    query: params.get("q") ?? "",
  };
}

/**
 * Catálogo filtrable de `/proyectos`. El HTML estático incluye todos los
 * expedientes; los filtros viven en la URL (fuente única) y se leen con
 * `useSyncExternalStore`, de modo que atrás/adelante y enlaces compartidos
 * restauran el estado sin efectos de sincronización.
 */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const contexts = useMemo(
    () => CONTEXT_ORDER.filter((item) => projects.some((p) => p.context === item)),
    [projects],
  );
  const statuses = useMemo(
    () => STATUS_ORDER.filter((item) => projects.some((p) => p.status === item)),
    [projects],
  );
  const technologies = useMemo(
    () =>
      Array.from(
        new Set(
          projects.flatMap((project) =>
            project.technologies.map((tech) => tech.name),
          ),
        ),
      ).sort((a, b) => a.localeCompare(b, "es")),
    [projects],
  );

  const search = useSyncExternalStore(
    subscribeToLocation,
    getLocationSearch,
    getServerLocationSearch,
  );
  const { context, status, technology, query } = useMemo(
    () => parseFilters(search, contexts, statuses, technologies),
    [search, contexts, statuses, technologies],
  );

  const updateFilters = (next: {
    context?: ContextFilter;
    status?: StatusFilter;
    technology?: string;
    query?: string;
  }) => {
    const merged = { context, status, technology, query, ...next };
    const params = new URLSearchParams();
    if (merged.context !== "all") params.set("contexto", merged.context);
    if (merged.status !== "all") params.set("estado", merged.status);
    if (merged.technology !== "all") {
      params.set("tecnologia", merged.technology);
    }
    if (merged.query !== "") params.set("q", merged.query);
    setLocationSearch(params.toString());
  };

  const filteredProjects = useMemo(() => {
    const terms = normalizeText(query.trim()).split(/\s+/).filter(Boolean);

    return projects.filter((project) => {
      if (context !== "all" && project.context !== context) return false;
      if (status !== "all" && project.status !== status) return false;
      if (
        technology !== "all" &&
        !project.technologies.some((item) => item.name === technology)
      ) {
        return false;
      }
      if (terms.length === 0) return true;

      const haystack = normalizeText(
        [
          project.title,
          project.description,
          project.fullDescription,
          project.role,
          contextConfig[project.context].label,
          statusConfig[project.status].label,
          ...project.technologies.map((item) => item.name),
          ...project.features,
        ].join(" "),
      );
      return terms.every((term) => haystack.includes(term));
    });
  }, [projects, context, status, technology, query]);

  const hasActiveFilters =
    context !== "all" ||
    status !== "all" ||
    technology !== "all" ||
    query.trim() !== "";

  const clearFilters = () =>
    updateFilters({
      context: "all",
      status: "all",
      technology: "all",
      query: "",
    });

  return (
    <>
      <div className="rounded-lg border border-border bg-card/60 p-5 sm:p-6">
        <div className="flex flex-wrap gap-x-8 gap-y-5">
          <fieldset>
            <legend className="data-label mb-2">Contexto</legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={context === "all"}
                onClick={() => updateFilters({ context: "all" })}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  context === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                Todos
              </button>
              {contexts.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={context === item}
                  onClick={() => updateFilters({ context: item })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    context === item
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {contextConfig[item].label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="data-label mb-2">Estado</legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={status === "all"}
                onClick={() => updateFilters({ status: "all" })}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  status === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                Todos
              </button>
              {statuses.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={status === item}
                  onClick={() => updateFilters({ status: item })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    status === item
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {statusConfig[item].label}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="technology-filter"
              className="data-label mb-2 block"
            >
              Tecnología
            </label>
            <select
              id="technology-filter"
              value={technology}
              onChange={(event) =>
                updateFilters({ technology: event.target.value })
              }
              className="h-[30px] max-w-56 rounded-md border border-border bg-card px-2.5 font-mono text-xs text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="all">Todas</option>
              {technologies.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-56 flex-1">
            <label htmlFor="project-search" className="data-label mb-2 block">
              Buscar
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) =>
                  updateFilters({ query: event.target.value })
                }
                placeholder="Nombre, stack, rol…"
                autoComplete="off"
                className="h-[30px] w-full rounded-md border border-border bg-card pl-8 pr-3 font-mono text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p
            role="status"
            aria-live="polite"
            className="font-mono text-xs text-muted-foreground"
          >
            Mostrando {filteredProjects.length} de {projects.length} proyectos
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <X className="size-3.5" aria-hidden="true" />
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <ul
          className="mt-8 grid list-none grid-cols-1 gap-6 md:grid-cols-2"
          aria-label="Proyectos"
        >
          {filteredProjects.map((project) => (
            <li key={project.id} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-border bg-card/40 px-6 py-14 text-center">
          <p className="font-semibold text-foreground">
            Ningún proyecto coincide con estos filtros.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Prueba con otro término, cambia el contexto o quita alguna
            tecnología.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <X className="size-3.5" aria-hidden="true" />
            Limpiar filtros
          </button>
        </div>
      )}
    </>
  );
}
