# Portafolio de Claudia Alfonso

Portafolio full-stack bajo el sistema de diseño **"Ingeniería de evidencia"**:
cada afirmación del sitio existe en un repositorio. Sin métricas inventadas,
sin lorem ipsum, sin placeholders.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, SSG) + React 19 + TypeScript
- Tailwind CSS 4 con tokens OKLCH (`app/globals.css`)
- [motion](https://motion.dev) para el sistema de movimiento
- Fuentes locales (Inter + Roboto Mono + Instrument Serif vía
  `next/font/local`): `dev` y `build` funcionan sin red

## Estructura

```
app/
  layout.tsx           metadata global + tema + navegación
  page.tsx             hero, proyectos (índice), habilidades, servicios, sobre mí
  proyectos/[id]/      expediente completo de cada proyecto (SSG)
  opengraph-image.tsx  imagen OG generada en build (no hay PNG que envejezca)
components/            UI por componente; ui/ = primitivas
data/
  site.ts              identidad única: email, enlaces, CV, métricas del hero
  projects.ts          expedientes (datos verificables; no se inventan cifras)
  timeline.ts          hitos de carrera (solo verificables)
lib/
  motion.ts            presupuesto y variantes de movimiento
  project-meta.ts      etiquetas/estados compartidos de proyecto
```

## Reglas del sistema

1. **Un solo acento** (violeta) por tema; los colores crudos de Tailwind solo
   codifican *estado* (completado, reto, aprendizaje).
2. **Movimiento**: un momento orquestado (el grafo del hero); reveals `once`;
   sin parallax; `prefers-reduced-motion` respetado en CSS, en el sistema
   `motion` y en los contadores.
3. **Honestidad**: si un dato no existe (CV, LinkedIn), la UI oculta la acción
   en vez de enlazar a un 404.

## Antes de publicar (ver `data/site.ts`)

- [ ] `email`, `linkedin` → valores reales
- [ ] `url` (o env `NEXT_PUBLIC_SITE_URL`) → dominio definitivo
- [ ] Colocar el CV en `public/cv.pdf` y fijar `cvUrl: "/cv.pdf"` (mientras sea
      `null`, el botón de CV no se muestra)
- [ ] Añadir hitos reales a `data/timeline.ts` (formación, experiencia)

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
