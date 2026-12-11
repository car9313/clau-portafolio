/**
 * Modelo único de proyecto del portafolio.
 *
 * Antes existían dos definiciones incompatibles (`ProjectPrueba` en la sección
 * y `Project` en la card, esta última con un `complexity` que nunca se usaba).
 * Este archivo es la única fuente de verdad: si un campo deja de mostrarse,
 * se borra aquí y TypeScript avisa en los datos.
 */

export type ProjectStatus = "completed" | "in-development";

export type ProjectContext = "personal" | "freelance" | "company" | "open-source";

export type TechCategory = "frontend" | "backend" | "database" | "tools";

export interface TechWithCategory {
  name: string;
  category: TechCategory;
}

export interface Project {
  /** Identificador estable; se usa como `key` de React. */
  id: string;
  title: string;
  /** Resumen de una o dos líneas para la tarjeta. */
  description: string;
  /** Texto completo que se muestra en el modal. */
  fullDescription: string;
  /** Año de finalización (o de inicio si sigue en desarrollo). */
  year: number;
  /** Rol desempeñado: "Desarrolladora Full-Stack", "Diseño y desarrollo"... */
  role: string;
  /** Duración legible: "4 meses", "En curso". */
  duration: string;
  /** Resultados u objetivos alcanzados, no funcionalidades. */
  impact: string[];
  features: string[];
  technologies: TechWithCategory[];
  images: string[];
  /** Sin URL no se pinta el botón de GitHub. */
  githubUrl?: string;
  /** Sin URL no se pinta el botón de demo. */
  demoUrl?: string;
  status: ProjectStatus;
  context: ProjectContext;
  challenges: string[];
  learnings: string[];
}
