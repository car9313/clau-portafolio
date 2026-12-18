import type { ProjectContext } from "@/types/project";

export interface TimelineEntry {
  year: number;
  title: string;
  description: string;
  details: string;
  /** Enlace al expediente del proyecto, si existe en este sitio. */
  href?: string;
}

/**
 * Hitos de la carrera. Regla del portafolio: solo hitos verificables con
 * repositorio, demo o documentación. Nada de relleno.
 *
 * ── COMPLETAR ────────────────────────────────────────────────────────────
 * Añade aquí formación y experiencia real (año, título, qué se puede
 * comprobar). Cada entrada nueva debe poder sostenerse con un enlace o un
 * hecho público, igual que las dos actuales.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    year: 2026,
    title: "Publica AI Competency Map",
    description:
      "Mapa de 53 competencias de AI Engineering con repaso espaciado, sin backend ni cuentas.",
    details:
      "231 pruebas, 6 gates de CI, auditoría de accesibilidad con axe integrada y 118 páginas estáticas exportadas con coste de infraestructura cero.",
    href: "/proyectos/ai-competency-map",
  },
  {
    year: 2026,
    title: "Puerto de Angular a React sin heredar deuda",
    description:
      "Un nomenclador administrativo en Angular 21 se porta a React 19: viajan los contratos verificados, no el framework.",
    details:
      "190 pruebas, RBAC de punta a punta con un 403 real y los 249 países exportados del API como fixtures: la demo no inventa datos.",
    href: "/proyectos/dashboard-react",
  },
  {
    year: 2026,
    title: "DevBlog: el contenido como dato",
    description:
      "Blog técnico sin base de datos: 14 artículos en Markdown con frontmatter validado por Zod, RSS y sitemap generados.",
    details:
      "112 pruebas en 10 archivos sobre el mismo data layer que renderiza la UI; el SearchDialog se carga diferido y el grid pagina al scroll.",
    href: "/proyectos/claudia-blog",
  },
  {
    year: 2026,
    title: "DevEvents: plataforma de eventos con roles",
    description:
      "Plataforma de eventos para developers: catálogo público con reservas por cupo atómico y panel del organizador con métricas en SQL.",
    details:
      "191 pruebas en 16 archivos; cuatro roles verificados en el servidor y migraciones versionadas con drizzle-kit sobre SQLite.",
    href: "/proyectos/dev-events",
  },
];

/** Etiquetas de contexto reutilizadas del modelo de proyectos. */
export const contextLabels: Record<ProjectContext, string> = {
  personal: "Personal",
  freelance: "Freelance",
  company: "Empresa",
  "open-source": "Open Source",
};
