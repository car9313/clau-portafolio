import type {
  ProjectContext,
  ProjectStatus,
  TechCategory,
} from "@/types/project";

/**
 * Etiquetas y estilos compartidos por la tarjeta, el modal y los filtros.
 * Viven aquí para que el texto que ve el usuario ("Completado", "Empresa"...)
 * se defina una sola vez.
 */

export const statusConfig: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  completed: {
    label: "Completado",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  "in-development": {
    label: "En desarrollo",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  },
};

export const contextConfig: Record<
  ProjectContext,
  { label: string; className: string }
> = {
  personal: {
    label: "Personal",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400",
  },
  freelance: {
    label: "Freelance",
    className:
      "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
  },
  company: {
    label: "Empresa",
    className:
      "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
  },
  "open-source": {
    label: "Open Source",
    className:
      "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
  },
};

export const techCategoryConfig: Record<
  TechCategory,
  { label: string; className: string }
> = {
  frontend: {
    label: "Frontend",
    className:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  backend: {
    label: "Backend",
    className:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  database: {
    label: "Base de datos",
    className:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  },
  tools: {
    label: "Herramientas",
    className:
      "bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-300",
  },
};

/** Orden en el que se agrupan las tecnologías dentro del modal. */
export const techCategoryOrder: TechCategory[] = [
  "frontend",
  "backend",
  "database",
  "tools",
];
