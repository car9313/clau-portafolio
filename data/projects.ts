import type { Project } from "@/types/project";

/**
 * Proyectos reales del portafolio.
 *
 * Cada cifra de `impact` se puede comprobar en el repositorio o en la
 * documentación del proyecto. No se inventan métricas: si un número cambia,
 * se actualiza aquí.
 */
export const projects: Project[] = [
  {
    id: "ai-competency-map",
    title: "AI Competency Map",
    description:
      "Mapa de competencias de AI Engineering donde el progreso se deriva de la evidencia: 53 competencias con prerrequisitos y un motor de repaso espaciado, sin backend ni cuentas.",
    fullDescription:
      "Herramienta de aprendizaje para desarrolladores que necesitan construir con IA y no tienen un mapa mental del campo. Une un grafo de 53 competencias ordenado por prerrequisitos con un motor de evaluación que calcula qué sabes y cuándo repasarlo: una competencia no guarda estado, se proyecta desde un registro append-only de intentos. El resultado es una exportación estática de 118 páginas, sin backend, sin cuentas y sin claves de API, con coste de infraestructura cero.",
    year: 2026,
    role: "Producto, diseño y desarrollo",
    duration: "Fases 1–3, 2 días",
    impact: [
      "53 competencias y 426 ítems publicados, con justificación por cada distractor",
      "231 tests en 24 archivos y 6 gates de CI: tipos, lint, tests, contenido, build y accesibilidad",
      "118 páginas estáticas exportadas con coste de infraestructura cero",
      "16 problemas de accesibilidad corregidos, detectados con axe en navegador real",
    ],
    features: [
      "Grafo de 53 competencias ordenado por prerrequisitos",
      "Motor de repaso espaciado con eje de confianza",
      "Evaluación ítem a ítem: una competencia no se marca, se demuestra",
      "Linter de contenido R1–R7 que rompe el build si falta una lección o un ítem",
      "Exportación estática: sin backend, sin cuentas, sin claves de API",
      "Auditoría de accesibilidad con axe dentro del CI",
    ],
    technologies: [
      { name: "Next.js", category: "frontend" },
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "Zod", category: "tools" },
      { name: "Vitest", category: "tools" },
      { name: "Playwright", category: "tools" },
      { name: "GitHub Actions", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Next.js", note: "exportación estática" },
            { name: "React" },
            { name: "TypeScript" },
            { name: "Tailwind CSS" },
          ],
        },
        {
          label: "Verificación y publicación",
          chips: [
            { name: "Zod", note: "valida las 53 competencias" },
            { name: "Vitest", note: "231 tests" },
            { name: "Playwright", note: "axe en navegador real" },
            { name: "GitHub Actions", note: "6 gates de CI" },
          ],
        },
      ],
      links: [
        {
          label:
            "El linter R1–R7 revisa el contenido y rompe el build si falta una lección o un ítem",
        },
      ],
      note: "Se exporta como 118 páginas estáticas: sin backend, sin cuentas y sin claves de API.",
    },
    images: [
      "/projects/ai-competency-map/mapa.png",
      "/projects/ai-competency-map/competencia.png",
      "/projects/ai-competency-map/hoy.png",
    ],
    githubUrl: "https://github.com/car9313/ai-competency-map",
    demoUrl: "https://ai-competency-map.vercel.app",
    status: "completed",
    context: "open-source",
    challenges: [
      "El mapa se renderizaba en cliente y el HTML salía vacío (14,7 KB): separar contenido de servidor y aislar solo el diagrama lo llevó a 101,7 KB con el grafo dentro",
      "Los nodos del SVG no respondían al clic: la captura de puntero y un área de 11 px se resolvieron con un rect transparente de 112×58",
      "El violeta de marca hacía dos trabajos incompatibles (3,5:1 sobre blanco): hubo que separarlo en dos tokens",
      "El enlace de salto movía la vista pero dejaba el foco en body, y axe lo daba por bueno",
      "El linter R1–R7 cazó 24 errores al publicar 12 competencias antes de conectar sus archivos",
    ],
    learnings: [
      "La verificación que importa es qué recibe quien no ejecuta JavaScript, no cómo se ve al navegar",
      "Derivar el estado permite cambiar las reglas del planificador sin migrar los datos de nadie",
      "Un gate que falla al azar se acaba ignorando: reintento por ruta y waitUntil load",
      "Escribir el texto junto al comportamiento: dos frases prometían lo que el sistema no hacía",
      "En un producto cuyo valor es el contenido, la infraestructura sin contenido no demuestra nada",
    ],
  },
  {
    id: "dashboard-react",
    title: "Dashboard React · Nomenclador de Países",
    description:
      "Port a React de un dashboard administrativo Angular 21: sesión con refresh, RBAC en tres capas, tabla con estado en la URL y 249 países desde contratos verificados del API.",
    fullDescription:
      "Migración de la lógica —no del código— de un nomenclador administrativo en Angular 21 a React 19. Lo que viaja son contratos verificados, reglas de negocio y decisiones de UX; lo que no viaja es Angular, PrimeNG y la deuda acumulada. Incluye login con refresh token cifrado, RBAC en tres capas, tabla con búsqueda sin acentos, orden y filtros sincronizados con la URL, alta y edición con validación Zod, y un inicio con métricas derivadas. Al no disponer de credenciales válidas del backend, la aplicación se construye y se prueba contra MSW con los 249 países reales exportados del API: los datos no se inventaron.",
    year: 2026,
    role: "Arquitectura y desarrollo",
    duration: "Fases F0–F7, 1 día",
    impact: [
      "178 pruebas unitarias y de integración (25 archivos) y 12 pruebas e2e en navegador real",
      "Presupuesto de arranque de 184 KB gzip que rompe el build si se excede",
      "249 países reales exportados del API como fixtures: la demo no inventa datos",
      "RBAC verificado de punta a punta con un usuario sin permisos (403 real)",
    ],
    features: [
      "Login con refresh token cifrado (AES-GCM) y rotación single-flight",
      "RBAC en tres capas: ruta, componente y acción",
      "Tabla con búsqueda sin acentos, orden y filtros sincronizados con la URL",
      "Alta y edición con react-hook-form y Zod",
      "Inicio con KPIs derivados y detalle por país",
      "Sistema de diseño con tokens, catálogo de componentes y modo claro/oscuro",
    ],
    technologies: [
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "TanStack Query", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "Vite", category: "tools" },
      { name: "Vitest", category: "tools" },
      { name: "Playwright", category: "tools" },
      { name: "MSW", category: "tools" },
      { name: "Zod", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "React" },
            { name: "TypeScript" },
            { name: "TanStack Query", note: "caché del servidor" },
            { name: "Tailwind CSS" },
          ],
        },
        {
          label: "Datos",
          chips: [
            { name: "API pública de países" },
            { name: "Zod", note: "valida los contratos" },
            { name: "MSW", note: "intercepta en la demo" },
          ],
        },
        {
          label: "Verificación y build",
          chips: [
            { name: "Vitest", note: "178 unitarias e integración" },
            { name: "Playwright", note: "12 e2e en navegador real" },
            { name: "Vite", note: "presupuesto de 184 KB gzip" },
          ],
        },
      ],
      links: [
        { label: "TanStack Query pide y cachea", marks: ["TanStack Query"] },
        {
          label:
            "Vitest y Playwright prueban contra esos mismos contratos",
          marks: ["Vitest", "Playwright"],
        },
      ],
      note: "En la demo, MSW responde con los 249 países exportados del API real como fixtures: los mismos datos, sin red y sin inventar nada.",
    },
    images: [
      "/projects/dashboard-react/listado.png",
      "/projects/dashboard-react/inicio.png",
      "/projects/dashboard-react/acceso-denegado.png",
    ],
    status: "completed",
    context: "personal",
    challenges: [
      "El backend exigía credenciales que no tenía: se exportaron los 249 países reales como fixtures y MSW permitió construir y probar sin inventar datos",
      "Una carrera en el arranque entre el router y MSW hacía fallar el primer render: se resolvió encadenando el bootstrap",
      "Playwright responde 403 por región en esta máquina: el e2e usa el Edge instalado y en CI instala Chromium",
      "TypeScript 7 rompe typescript-eslint: se fijó TS 5.9 y el riesgo quedó documentado en lugar de ignorado",
    ],
    learnings: [
      "Portar lógica, no código: los contratos verificados viajan, el framework de origen y su deuda no",
      "Sin acceso al backend, una demo con fixtures reales sigue siendo honesta",
      "Un presupuesto de gzip en CI convierte el rendimiento en una regla, no en una intención",
      "El estado de los filtros pertenece a la URL; el almacenamiento de sesión solo siembra la primera visita",
    ],
  },
  {
    id: "claudia-blog",
    title: "DevBlog · Blog técnico sin base de datos",
    description:
      "Catorce artículos en Markdown con frontmatter validado, RSS y sitemap generados, y una cuadrícula que serverside-renderiza el archivo completo y pagina al hacer scroll.",
    fullDescription:
      "Next.js 16 y React 19 sobre contenido plano: los posts son archivos Markdown cuyo frontmatter se valida con Zod contra una taxonomía de categorías autoritativa — un post con categoría inexistente es inválido, punto. La pipeline de render (unified + remark-gfm + rehype + Shiki + rehype-sanitize) produce HTML resaltado y seguro desde el servidor. La cuadrícula renderiza en el servidor todas las tarjetas para que crawlers y usuarios sin JS vean el archivo completo, y colapsa a la primera página solo al hidratar; el infinite scroll vive en un IntersectionObserver cuyo updater es puro. El SearchDialog (Radix + búsqueda) se carga diferido fuera del bundle inicial, PostCard está memoizado con comparador por slug y las secciones usan content-visibility. Cien por cien SSG: sitemap, RSS y robots se generan desde el mismo data layer que la UI.",
    year: 2026,
    role: "Diseño y desarrollo",
    duration: "En curso",
    impact: [
      "112 pruebas en 10 archivos: frontmatter, markdown, RSS, sitemap, imágenes, tema y cuadrícula",
      "14 artículos publicados sin base de datos: Markdown con frontmatter validado por Zod",
      "−15–25 KB de JS inicial al diferir el SearchDialog (medido y documentado en OPTIMIZACIONES.md)",
      "SSG completo: sitemap, RSS y robots generados desde el mismo data layer de la UI",
    ],
    features: [
      "Cuadrícula con entrada animada e infinite scroll por IntersectionObserver",
      "El servidor renderiza todos los posts y el cliente colapsa a la primera página: SEO sin trampa",
      "Categorías autoritativas definidas en código: sin categoría válida no hay post",
      "Portadas deterministas por categoría para los artículos sin imagen",
      "Código resaltado con Shiki y saneado con rehype-sanitize",
      "RSS, sitemap, robots y fronteras de error por ruta (error.tsx / global-error.tsx)",
    ],
    technologies: [
      { name: "Next.js", category: "frontend" },
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "Framer Motion", category: "frontend" },
      { name: "Vitest", category: "tools" },
      { name: "Zod", category: "tools" },
      { name: "Shiki", category: "tools" },
      { name: "pnpm", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Next.js", note: "SSG completo" },
            { name: "React" },
            { name: "TypeScript" },
            { name: "Tailwind CSS" },
            { name: "Framer Motion", note: "entrada de las tarjetas" },
          ],
        },
        {
          label: "Contenido",
          chips: [
            { name: "Markdown", note: "frontmatter + cuerpo" },
            { name: "Zod", note: "valida el frontmatter" },
            { name: "Shiki", note: "resalta el código" },
          ],
        },
        {
          label: "Verificación",
          chips: [
            { name: "Vitest", note: "112 pruebas en 10 archivos" },
            { name: "pnpm" },
          ],
        },
      ],
      links: [
        {
          label:
            "Cada post pasa por Zod antes de existir: sin categoría válida no hay post",
          marks: ["Zod"],
        },
        {
          label:
            "Vitest cubre frontmatter, markdown, RSS, sitemap, imágenes, tema y cuadrícula",
          marks: ["Vitest"],
        },
      ],
      note: "Cien por ciento SSG: sitemap, RSS y robots se generan desde el mismo data layer que la UI.",
    },
    images: [
      "/projects/claudia-blog/portada.png",
      "/projects/claudia-blog/articulo.png",
      "/projects/claudia-blog/busqueda.png",
    ],
    githubUrl: "https://github.com/car9313/claudia-blog",
    demoUrl: "https://claudia-blog.vercel.app",
    status: "in-development",
    context: "personal",
    challenges: [
      "El stagger de entrada usaba el índice global (delay = i × 0.1 s): al cargar páginas profundas del infinite scroll, las tarjetas aparecían con segundos de retardo y la lista parecía moverse sola — el retardo debía ligarse a la llegada al viewport, no a la posición en la lista",
      "AnimatePresence animaba la salida de las tarjetas que solo existían para el HTML del servidor: la lista completa parpadeaba 200 ms en cada carga; se resolvió desmontando sin exit animations",
      "El lazy-load con ssr:false del diálogo necesitó un placeholder del tamaño del trigger para no desplazar la cabecera al abrir",
      "Las fechas del frontmatter rompían la hidratación entre servidor y cliente: el bug se documentó como artículo del propio blog",
    ],
    learnings: [
      "El contenido con schema es infraestructura: la taxonomía validada por Zod elimina de raíz una clase entera de errores de edición",
      "Un blog que escribe sobre sus propios bugs convierte el mantenimiento en material editorial",
      "El bundle inicial es un presupuesto, no un deseo: medir qué cuesta cada dependencia antes de importarla en la raíz",
    ],
  },
  {
    id: "dev-events",
    title: "DevEvents · Plataforma de eventos para developers",
    description:
      "Explorar eventos, ver el detalle y reservar plaza; y del otro lado, un panel de organizador con métricas en SQL. Cuatro roles verificados en el servidor y cupo atómico.",
    fullDescription:
      "Next.js 16 (App Router, RSC) y React 19 sobre SQLite/libSQL con Drizzle ORM. Dos superficies sobre el mismo dominio: el catálogo público — home en español con buscador y hasta 6 próximos, /events con búsqueda q, filtros por tag y modalidad, Próximos/Pasados y paginación de 9 — y el panel del organizador: métricas globales calculadas en SQL, listado paginado de 10, alta/edición/borrado de eventos propios con imagen validada y gestión por evento con KPIs, tabla de reservas y export CSV. La administración aprueba solicitudes de rol, crea usuarios y audita cambios. Cuatro roles —visitante, attendee, organizer, admin— verificados en el servidor en proxy.ts y en cada server action: la UI solo oculta, nunca autoriza. El registro público siempre crea attendee; ser organizador se solicita y un admin lo aprueba. La reserva descuenta cupo de forma atómica con UNIQUE(event_id, attendee_email) y permite volver a reservar tras cancelar. Estado: F0–F3.7 completadas; pendientes F4 (check-in por QR y tablero en vivo) y F5 (calidad y despliegue, diferido en ADR-010).",
    year: 2026,
    role: "Producto, arquitectura y desarrollo",
    duration: "Fases F0–F3.7 · en curso",
    impact: [
      "191 pruebas en 16 archivos con un gate único antes de dar algo por terminado: typecheck + lint + test + build",
      "4 roles con permisos verificados en el servidor —en proxy.ts y en cada server action—: la UI solo oculta",
      "Reservas con cupo atómico: UNIQUE(event_id, attendee_email) impide dobles reservas y cancelar permite rebook",
      "Panel del organizador con métricas globales calculadas en SQL y export CSV por evento",
    ],
    features: [
      "Home en español con buscador y hasta 6 próximos (sin pasados)",
      "Catálogo /events con búsqueda q, filtros por tag y modalidad, Próximos/Pasados y paginación de 9",
      "Badges «Últimos lugares» y «Cupo completo»; detalle con agenda, tags, organizador y eventos similares",
      "Panel del organizador: métricas globales en SQL, listado paginado de 10 y alta/edición/borrado con imagen validada",
      "Gestión por evento con KPIs, tabla de reservas y export CSV",
      "Administración: solicitudes de rol, creación de usuarios, cambio de rol y auditoría",
      "Registro público siempre como attendee; organizer se solicita y lo aprueba un admin",
    ],
    technologies: [
      { name: "Next.js", category: "frontend" },
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "Drizzle ORM", category: "database" },
      { name: "SQLite / libSQL", category: "database" },
      { name: "better-auth", category: "tools" },
      { name: "ImageKit", category: "tools" },
      { name: "Vitest", category: "tools" },
      { name: "pnpm", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Next.js", note: "App Router y RSC" },
            { name: "React" },
            { name: "TypeScript" },
            { name: "Tailwind CSS" },
          ],
        },
        {
          label: "Datos y sesión",
          chips: [
            { name: "SQLite", note: "archivo local en dev" },
            { name: "Drizzle ORM", note: "5 migraciones versionadas" },
            { name: "better-auth", note: "sesión y roles" },
            { name: "ImageKit", note: "imágenes validadas" },
          ],
        },
        {
          label: "Operación",
          chips: [
            { name: "Server Actions", note: "sin fetch a la propia API" },
            { name: "proxy.ts", note: "guard de rutas en Next 16" },
            { name: "Vitest", note: "191 pruebas en 16 archivos" },
            { name: "pnpm", note: "verify: tipos, lint, tests y build" },
          ],
        },
      ],
      links: [
        {
          label:
            "Las server actions leen y escriben con Drizzle; nunca hay fetch a la propia API desde un componente de servidor",
          marks: ["Server Actions"],
        },
        {
          label:
            "Auth y permisos se verifican en proxy.ts y en cada action: la UI solo oculta, nunca autoriza",
          marks: ["proxy.ts"],
        },
      ],
      note: "F0–F3.7 completadas; pendiente F4 (check-in por QR y tablero en vivo) y F5 (calidad y despliegue, diferido — ADR-010).",
    },
    images: [
      "/projects/dev-events/portada.png",
      "/projects/dev-events/catalogo.png",
      "/projects/dev-events/panel.png",
    ],
    githubUrl: "https://github.com/car9313/dev-events-next16-course",
    status: "in-development",
    context: "personal",
    challenges: [
      "El deploy en la nube quedó diferido a F5 (ADR-010): Turso está bloqueado desde Cuba; candidato Cloudflare D1 + Workers, con demo pública vía Cloudflare Tunnel",
      "Hacer fetch a la propia API desde un componente de servidor ya costó un Digest 2197305865: la regla es importar la server action (ADR-003)",
      "next/font/google colgaba el build por el proxy corporativo: fuentes self-hosted versionadas (ADR-002)",
      "El cupo se descuenta de forma atómica con UNIQUE(event_id, attendee_email); al editar se revalida el cupo (R2) y al eliminar se avisa de las reservas (R4)",
      "Registro público siempre attendee; el admin nunca se auto-asigna: ser organizer requiere solicitud aprobada",
    ],
    learnings: [
      "Verificar el gate completo —typecheck, lint, tests y build— antes de dar algo por terminado convierte la calidad en una puerta, no en una intención",
      "Las reglas de permisos se prueban en el servidor: una interfaz que oculta botones no es seguridad",
      "Planear el deploy como fase explícita permitió seguir construyendo offline con SQLite local y fuentes versionadas",
      "Cada cambio de schema va con migración de drizzle-kit: db:push solo sirve para explorar en local",
    ],
  },
];
