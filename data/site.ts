/**
 * Identidad del sitio: la ÚNICA fuente de verdad para datos de contacto.
 *
 * Todos los valores se sobrescriben con variables de entorno `NEXT_PUBLIC_*`
 * (ver `.env.example`): en local con `.env.local`, en despliegue desde la
 * configuración de Vercel. Los defaults dejan el sitio funcionando sin env.
 *
 * Regla de honestidad: un dato `null` ⇒ la UI OCULTA la acción en vez de
 * enlazar a un 404 o a un perfil inventado.
 *
 * ── PENDIENTE (llegarán por env cuando existan) ───────────────────────────
 *  • NEXT_PUBLIC_LINKEDIN_URL → perfil real
 *  • NEXT_PUBLIC_SITE_URL     → dominio definitivo
 *  • NEXT_PUBLIC_CV_URL       → colocar el PDF en public/ y apuntar a "/cv.pdf"
 */

const env = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export const site = {
  name: "Claudia Alfonso",
  fullName: "Claudia Alfonso Rodriguez",
  role: "Desarrolladora Full-Stack",
  headline: "Ingeniera de Software",
  tagline:
    "Productos y plataformas cuya calidad se puede comprobar en los proyectos públicos; los corporativos cuentan su stack y sus decisiones, sin métricas inventadas.",

  /** Dominio definitivo. Mientras sea placeholder, solo afecta a metadata. */
  url:
    env(process.env.NEXT_PUBLIC_SITE_URL) ??
    "https://claudia-alfonso.vercel.app",

  email: env(process.env.NEXT_PUBLIC_EMAIL) ?? "claudiaar9313@gmail.com",

  github: env(process.env.NEXT_PUBLIC_GITHUB_URL) ?? "https://github.com/car9313",

  /** null ⇒ no se muestra el icono de LinkedIn. */
  linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL),

  /** null ⇒ no se muestra el botón de CV (evita el 404 de /cv.pdf). */
  cvUrl: env(process.env.NEXT_PUBLIC_CV_URL),
} as const;

/**
 * Métricas del hero. Cada número existe en el repositorio o la documentación
 * del proyecto correspondiente (ver `data/projects.ts`); no se redondean ni
 * se inventan. Si el proyecto cambia, se actualiza aquí.
 */
export const heroMetrics = [
  { value: 954, label: "pruebas automatizadas", source: "231 + 178 + 12 e2e + 112 + 191 + 230 en los cinco proyectos públicos" },
  { value: 249, label: "países con datos reales", source: "Dashboard React" },
  { value: 14, label: "artículos publicados", source: "DevBlog" },
  { value: 0, label: "datos inventados", source: "política del portafolio" },
] as const;
