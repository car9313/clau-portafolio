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
  {
    id: "taskify",
    title: "Taskify · Gestión personal de proyectos y tareas",
    description:
      "Aplicación personal de proyectos y tareas sobre PostgreSQL: cada persona ve solo lo suyo, el acceso es con GitHub OAuth y el tablero kanban se maneja con teclado, táctil o arrastre.",
    fullDescription:
      "Next.js 16 (App Router, RSC) y React 19 sobre PostgreSQL 17 con Drizzle ORM. Un shell con sidebar colapsable y drawer móvil reúne el dashboard —cuatro KPI globales y tareas agrupadas en Vencidas, Hoy, Próximas y Completadas recientes—, Mis tareas con filtro por estado y un tablero kanban por proyecto con conmutador Lista | Tablero: se mueve arrastrando en escritorio o con el menú «Mover a…» para teclado y táctil, y un conflicto de versión responde 409 devolviendo la tarjeta a su columna con aviso. El aislamiento por propietario vive en el esquema —owner_id NOT NULL, FK compuesta (project_id, owner_id), consultas siempre acotadas— y un recurso ajeno devuelve el mismo 404 que uno inexistente. La sesión es propia con Better Auth y GitHub OAuth de una única cuenta: allowlist de propietario en los hooks de creación de usuario y de cuenta, rate limiting en base de datos y fallo cerrado sin configuración válida. La API tiene contrato OpenAPI 3.1 y errores Problem con correlationId. Estado: features 002–005 implementadas y verificadas en local; el despliegue en Vercel + Neon está aplazado.",
    year: 2026,
    role: "Producto, arquitectura y desarrollo",
    duration: "Features 002–005 · en curso",
    impact: [
      "230 pruebas en verde: 103 unitarias, 64 de integración contra PostgreSQL 17, 8 de contrato y 55 e2e en Chrome real",
      "Aislamiento por propietario desde el esquema: owner_id NOT NULL, FK compuesta (project_id, owner_id) y 404 indistinguible para recurso ajeno",
      "Acceso con GitHub OAuth de cuenta única: allowlist en user.create.before y account.create.before, rate limiting en base de datos y fallo cerrado",
      "Tres guardas estáticas verifican que toda consulta incluya owner_id, la cobertura de temas y las fronteras cliente/servidor",
    ],
    features: [
      "Shell con sidebar colapsable (240 ↔ 72 px) y drawer con foco atrapado en móvil",
      "Inicio con cuatro KPI globales y tareas en Vencidas, Hoy, Próximas y Completadas recientes",
      "Mis tareas con filtro por estado y edición en panel de diálogo",
      "Tablero kanban por proyecto con Lista | Tablero, arrastre en escritorio y menú «Mover a…» para teclado y táctil",
      "Conflicto de edición con 409: la segunda pestaña no sobrescribe el cambio de la primera",
      "Tema Claro, Oscuro y Sistema aplicado antes del primer pintado",
      "Proyectos con recuentos por estado; no se eliminan mientras tengan tareas",
    ],
    technologies: [
      { name: "Next.js", category: "frontend" },
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "PostgreSQL", category: "database" },
      { name: "Drizzle ORM", category: "database" },
      { name: "Better Auth", category: "backend" },
      { name: "Zod", category: "tools" },
      { name: "Vitest", category: "tools" },
      { name: "Playwright", category: "tools" },
      { name: "Docker", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Next.js", note: "App Router y RSC" },
            { name: "React" },
            { name: "TypeScript", note: "6.0.2 fijado" },
            { name: "Tailwind CSS" },
            { name: "next-themes", note: "Claro / Oscuro / Sistema" },
          ],
        },
        {
          label: "Datos y sesión",
          chips: [
            { name: "PostgreSQL", note: "17 en Docker" },
            { name: "Drizzle ORM", note: "migraciones y FK compuesta" },
            { name: "Better Auth", note: "GitHub OAuth, 1.7.30" },
            { name: "Zod", note: "cuerpos y contrato OpenAPI" },
          ],
        },
        {
          label: "Verificación",
          chips: [
            { name: "Vitest", note: "103 unitarias + 64 integración + 8 contrato" },
            { name: "Playwright", note: "55 e2e con axe" },
            { name: "scripts/*.ps1", note: "3 guardas estáticas" },
          ],
        },
      ],
      links: [
        {
          label:
            "Next.js lee y escribe con Server Actions y Drizzle; nunca hace fetch a su propia API",
          marks: ["Next.js", "Drizzle"],
        },
        {
          label:
            "Vitest prueba contra PostgreSQL 17 real en Docker y Playwright recorre la interfaz con axe en ambos temas",
          marks: ["Vitest", "Playwright"],
        },
      ],
      note: "Solo local por ahora: el despliegue en Vercel + Neon está aplazado, así que no hay demo pública ni URL de producción.",
    },
    images: [
      "/projects/taskify/portada.png",
      "/projects/taskify/tablero.png",
      "/projects/taskify/tareas.png",
    ],
    githubUrl: "https://github.com/car9313/taskify",
    status: "in-development",
    context: "personal",
    challenges: [
      "La revisión de seguridad detectó que SignOutButton ignoraba un fallo al cerrar sesión: limpiaba la cookie y redirigía igual; ahora muestra el error, no redirige y está cubierto por e2e",
      "La allowlist del propietario solo cubría la creación de user y dejaba pasar el enlace implícito por correo con otra cuenta de GitHub: se añadió el hook account.create.before",
      "TypeScript 7 rompía typescript-eslint y pnpm lint: se fijó TypeScript 6.0.2 en lugar de dejar el lint desactivado",
      "El rate limit por IP con x-forwarded-for en Vercel puede caer en un cubo compartido: riesgo residual documentado como best-effort hasta configurar proxies de confianza",
    ],
    learnings: [
      "El aislamiento por ownerId nace en el esquema (NOT NULL + FK compuesta), no en una historia tardía: el recurso ajeno y el inexistente responden el mismo 404",
      "Una allowlist en un solo hook deja la puerta abierta: usuario y cuenta se cierran por separado y se prueban contra la base de datos real",
      "Si un botón ignora el resultado del servidor, limpia cookies y finge éxito: el fallo de cierre de sesión se muestra y no se redirige",
      "Fijar una versión de TypeScript que rompe la cadena de lint convierte una deuda de toolchain en una decisión documentada, no en ruido ignorado",
    ],
  },
  {
    id: "datys-tiendas",
    title: "DATYS Tiendas · Marketplace B2C multitienda",
    description:
      "Storefront B2C para descubrir y comprar en tiendas independientes desde el móvil: catálogo, perfiles de tienda, carrito y checkout sobre MedusaJS y Mercur.",
    fullDescription:
      "Storefront Next.js 16 (App Router, Server Components y cacheComponents) y React 19 para un marketplace multitienda pensado para compradores en Cuba, con prioridad móvil y conexiones limitadas. El recorrido va del descubrimiento de tiendas al perfil público de cada una, sus productos y ofertas, el carrito y el checkout; la capa de datos se apoya en el SDK tipado de MedusaJS/Mercur y valida las entradas con Zod. La fase de rediseño sustituye la apariencia genérica por una identidad propia —tokens, tipografía Rubik y Plus Jakarta Sans autoalojadas, componentes compartidos y catálogo en Storybook— sin alterar la lógica comercial existente. El backend de pruebas permite validar el checkout con pago manual; el proveedor definitivo y el despliegue siguen pendientes.",
    year: 2026,
    role: "Desarrollo frontend y sistema de diseño",
    duration: "En curso",
    impact: [
      "Rediseño de identidad propio y componentes compartidos sin alterar la lógica comercial del marketplace",
      "Storefront completo sobre MedusaJS/Mercur: catálogo, perfiles de tienda, carrito, checkout, cuenta y pedidos",
      "Componentes base documentados en Storybook y documentación técnica con laboratorios interactivos",
      "Checkout verificado contra el backend de pruebas con pago manual, sin datos inventados",
    ],
    features: [
      "Home de descubrimiento y directorio de tiendas con perfil público por tienda",
      "Catálogo, detalle de producto y ofertas por vendedor sobre el SDK de Mercur",
      "Carrito y checkout con regiones y monedas (CUP y MLC) desde el backend",
      "Cuenta, pedidos y devoluciones; mensajería con TalkJS",
      "Sistema visual con tokens accesibles, modo claro/oscuro y foco visible",
      "Storybook con los componentes base del sistema de diseño",
      "Documentación técnica y laboratorios interactivos autocontenidos",
    ],
    technologies: [
      { name: "Next.js", category: "frontend" },
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "MedusaJS", category: "backend" },
      { name: "Mercur", category: "backend" },
      { name: "Zod", category: "tools" },
      { name: "Storybook", category: "tools" },
      { name: "Playwright", category: "tools" },
      { name: "pnpm", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Next.js", note: "App Router y cacheComponents" },
            { name: "React", note: "Server Components" },
            { name: "TypeScript" },
            { name: "Tailwind CSS" },
          ],
        },
        {
          label: "Comercio y datos",
          chips: [
            { name: "MedusaJS", note: "catálogo, carrito y pedidos" },
            { name: "Mercur", note: "marketplace multitienda" },
            { name: "Zod", note: "valida entradas" },
          ],
        },
        {
          label: "Verificación",
          chips: [
            { name: "node:test", note: "pruebas base del storefront" },
            { name: "Playwright", note: "recorridos e2e" },
            { name: "Storybook", note: "catálogo de componentes" },
            { name: "pnpm", note: "typecheck, lint y build" },
          ],
        },
      ],
      links: [
        {
          label:
            "Next.js consulta el catálogo y el checkout con el SDK de MedusaJS y Mercur; Zod valida los datos de entrada",
          marks: ["Next.js", "MedusaJS", "Mercur", "Zod"],
        },
        {
          label:
            "node:test cubre helpers y acciones, Playwright recorre el checkout y Storybook aísla los componentes",
          marks: ["node:test", "Playwright", "Storybook"],
        },
      ],
      note: "Código corporativo privado: el expediente describe producto, stack y decisiones; no se publican fuentes ni demo.",
    },
    images: [
      "/projects/datys-tiendas/portada.png",
      "/projects/datys-tiendas/tienda.png",
      "/projects/datys-tiendas/checkout.png",
    ],
    status: "in-development",
    context: "company",
    challenges: [
      "La integración continua quedó retirada temporalmente porque el runner corporativo no tiene salida a Internet para descargar pnpm; la configuración completa se conserva en el historial",
      "Stripe se descartó por decisión de producto y el proveedor definitivo sigue pendiente: el checkout técnico se valida con pago manual del backend de pruebas",
      "El baseline local mostró problemas de carga y estabilidad visual por imágenes externas: el rendimiento quedó documentado como deuda prioritaria antes de optimizar",
      "Los warnings de lint quedaron documentados como deuda para limpieza por lotes, sin ocultar la salida del gate",
    ],
    learnings: [
      "Rediseñar sin tocar lógica comercial exige conservar props, data-testid y accesibilidad mientras cambia solo la piel",
      "En un marketplace el comprador y su tarea mandan: el acceso de vendedores no debe desplazar el recorrido de compra",
      "La documentación y los laboratorios interactivos reducen el costo de incorporar a otra persona al frontend",
      "Un gate que no puede correr en el runner corporativo se documenta y se ejecuta en local; no se finge que existe",
    ],
  },
  {
    id: "sistema-devueltos",
    title: "Sistema Devueltos · Gestión de solicitudes de devolución",
    description:
      "Aplicación interna que acompaña una solicitud de devolución desde la carga de personas y sus verificaciones hasta la aprobación, la respuesta oficial y la operación de traslado.",
    fullDescription:
      "SPA Angular 21 (standalone, zoneless) con PrimeNG 21, Tailwind 4 y estado en @ngrx/signals mediante features propias. Modela dos entidades centrales: la solicitud de devolución —con personas que tienen ciclo de vida y estados propios, antecedentes, comprobaciones, certificación jurídica, aprobación del supervisor, respuestas integrada y oficial— y la devolución física (vuelo o buque) que agrupa solicitudes terminadas. El acceso se resuelve con RBAC en tres capas (menú, guard de ruta y directiva) sobre un único SessionStore; la sesión usa tokens cifrados con Web Crypto AES-GCM y refresh single-flight. Incluye nomencladores, seguridad (usuarios, roles, auditorías, parámetros) y un manual de usuario completo con matriz de permisos por rol.",
    year: 2026,
    role: "Desarrollo frontend y documentación funcional",
    duration: "En curso",
    impact: [
      "Flujo completo de negocio: solicitud, personas y verificaciones, aprobación, respuesta oficial y devolución física",
      "RBAC en tres capas sobre una única fuente de permisos, con seis roles de negocio diferenciados",
      "Manual de usuario completo con anexo de permisos y diagramas del flujo, generado a DOCX y PDF",
      "Base de pruebas unitarias con Vitest sobre dominio, stores, repositorios y componentes",
    ],
    features: [
      "Solicitudes de devolución con estados, filtros y detalle por número",
      "Personas por solicitud: insertadas, autorizadas y rechazadas, con ficha, edición y protección de cambios sin guardar",
      "Carga de antecedentes, comprobaciones y panel de decisión por persona",
      "Certificación jurídica y aprobación de solicitudes pendientes",
      "Operaciones de devolución (vuelo o buque) y marcado de personas devueltas o internadas",
      "Expediente de persona, supervisión y nomencladores (países, provincias, municipios, agencias y catálogos)",
      "Seguridad: usuarios, roles con árbol de permisos, auditorías y parámetros del sistema",
    ],
    technologies: [
      { name: "Angular", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "PrimeNG", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "@ngrx/signals", category: "frontend" },
      { name: "RxJS", category: "frontend" },
      { name: "Vitest", category: "tools" },
      { name: "ESLint", category: "tools" },
      { name: "pnpm", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Angular", note: "21 standalone y zoneless" },
            { name: "PrimeNG", note: "21 + temas" },
            { name: "Tailwind CSS", note: "4" },
            { name: "TypeScript", note: "5.9" },
          ],
        },
        {
          label: "Estado y seguridad",
          chips: [
            { name: "@ngrx/signals", note: "SessionStore + features propias" },
            { name: "RxJS", note: "flujos HTTP cancelables" },
            { name: "Web Crypto", note: "tokens AES-GCM" },
          ],
        },
        {
          label: "Verificación y entrega",
          chips: [
            { name: "Vitest", note: "dominio, stores y componentes" },
            { name: "ESLint", note: "flat config" },
            { name: "pnpm", note: "lint, test y build" },
          ],
        },
      ],
      links: [
        {
          label:
            "Angular consume la API a través de un contrato HTTP tipado; @ngrx/signals separa sesión, filtros y estado de pantalla",
          marks: ["Angular", "@ngrx/signals"],
        },
        {
          label:
            "Vitest prueba dominio, stores y componentes; ESLint y pnpm ejecutan las puertas de calidad",
          marks: ["Vitest", "ESLint", "pnpm"],
        },
      ],
      note: "Código corporativo privado: el expediente describe producto, stack y decisiones; no se publican fuentes ni demo.",
    },
    images: [
      "/projects/sistema-devueltos/solicitudes.png",
      "/projects/sistema-devueltos/personas.png",
      "/projects/sistema-devueltos/devoluciones.png",
    ],
    status: "in-development",
    context: "company",
    challenges: [
      "Un mismo formulario y sus estados derivados se comparten entre alta, edición y consulta sin duplicar reglas: el guard de cambios sin guardar evita perder trabajo",
      "Los listados de personas y solicitudes combinan filtros, paginación y estados de carga; la tabla y los stores se diseñaron para no recargar de más",
      "El sistema de permisos debe reflejarse en menú, rutas y botones sin lógicas paralelas: todo pasa por SessionStore.hasPermission",
      "La documentación funcional cambió junto al producto y obligó a mantener alineados manual, roles y estados reales",
    ],
    learnings: [
      "Separar solicitud y persona como ciclos de vida distintos simplifica un flujo con varios roles y estados",
      "El estado derivado con signals y un único escritor evita que la UI y la sesión se contradigan",
      "Un manual de usuario con capturas y matriz de permisos es parte del producto, no un anexo opcional",
      "Probar el dominio y los stores por separado hace visible una regla de negocio antes que un cambio de plantilla",
    ],
  },
  {
    id: "certificacion-extranjeros",
    title: "Certificación de Extranjeros · Gestión del trámite",
    description:
      "Aplicación interna para bandeja, detalle y decisión de solicitudes de certificación de identidad, con tres roles de proceso, RBAC y concurrencia optimista.",
    fullDescription:
      "SPA Angular 21 (standalone, zoneless) con PrimeNG 21, Tailwind 4 y @ngrx/signals que consume una API .NET. La bandeja lista solicitudes paginadas con filtros por fecha, estado, categoría y tipo de documento; el detalle reúne en pestañas perezosas los datos del solicitante, la comparación con la fuente de identidad, fotos, score, historial y solicitudes anteriores. Las acciones de proceso —Aprobar, Rechazar y Enviar a oficina— salen de allowedActions y del rol que determina el estado, nunca del cliente; cada decisión viaja con expectedVersion y un 409 obliga a recargar para evitar que dos usuarios resuelvan la misma solicitud. Suma causas de rechazo normalizadas, administración de usuarios, roles, auditorías, parámetros y nomencladores de países, provincias y municipios. La autenticación usa Web Crypto AES-GCM y refresh single-flight; identidad y permisos se piden a la API, nunca se decodifican del token.",
    year: 2026,
    role: "Desarrollo frontend",
    duration: "En curso",
    impact: [
      "Flujo de proceso con tres roles (Funcionario, Supervisor y Oficina) y ocho estados definidos",
      "Concurrencia optimista con expectedVersion y respuesta 409: dos usuarios no pueden resolver la misma solicitud",
      "RBAC en tres capas y sesión con refresh single-flight sobre Web Crypto AES-GCM",
      "Stores de tabla reutilizables y pruebas de dominio, stores, repositorios y componentes",
    ],
    features: [
      "Bandeja paginada de solicitudes con filtros por estado, categoría, tipo de documento y rango de fechas",
      "Detalle con pestañas perezosas: datos del solicitante, fuente de identidad, fotos, score, historial y solicitudes anteriores",
      "Comparación campo a campo entre lo declarado y la fuente de identidad, con paneles de fotografías",
      "Acciones Aprobar, Rechazar y Enviar a oficina habilitadas por allowedActions y confirmadas con observaciones",
      "Concurrencia optimista: expectedVersion en cada procesamiento y recarga ante un 409",
      "Seguridad: usuarios, roles con árbol de permisos, auditorías y parámetros del sistema",
      "Nomencladores: países, provincias, municipios y causas de rechazo",
    ],
    technologies: [
      { name: "Angular", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "PrimeNG", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "@ngrx/signals", category: "frontend" },
      { name: "RxJS", category: "frontend" },
      { name: "Vitest", category: "tools" },
      { name: "ESLint", category: "tools" },
      { name: "pnpm", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Angular", note: "21 standalone y zoneless" },
            { name: "PrimeNG", note: "21 + temas" },
            { name: "Tailwind CSS", note: "4" },
            { name: "TypeScript", note: "5.9" },
          ],
        },
        {
          label: "Estado y acceso",
          chips: [
            { name: "@ngrx/signals", note: "SessionStore + withServerTable" },
            { name: "RxJS", note: "HTTP cancelable" },
            { name: "Web Crypto", note: "tokens AES-GCM" },
          ],
        },
        {
          label: "Verificación",
          chips: [
            { name: "Vitest", note: "dominio, stores y componentes" },
            { name: "ESLint", note: "flat config" },
            { name: "pnpm", note: "lint, test y build" },
          ],
        },
      ],
      links: [
        {
          label:
            "Angular y @ngrx/signals concentran identidad, permisos y estado de la bandeja; el cliente no deduce roles ni acciones",
          marks: ["Angular", "@ngrx/signals"],
        },
        {
          label:
            "Vitest cubre dominio, stores y componentes; ESLint y pnpm ejecutan las puertas de lint, test y build",
          marks: ["Vitest", "ESLint", "pnpm"],
        },
      ],
      note: "Código corporativo privado: el expediente describe producto, stack y decisiones; no se publican fuentes ni demo.",
    },
    images: [
      "/projects/certificacion-extranjeros/bandeja.png",
      "/projects/certificacion-extranjeros/detalle.png",
      "/projects/certificacion-extranjeros/seguridad.png",
    ],
    status: "in-development",
    context: "company",
    challenges: [
      "El rol de proceso no lo elige la interfaz: depende del estado de la solicitud y la API responde 409 si el usuario no tiene ese rol; la UI solo muestra las acciones de allowedActions",
      "Dos usuarios podían resolver la misma solicitud: expectedVersion viaja en cada procesamiento y un 409 obliga a recargar y reintentar",
      "Las fuentes de identidad, fotos y score dependen de contratos externos aún sin endpoint: la UI los modela como mocks para integrarlos sin reescribir pantallas",
      "Angular 22 quedó descartado porque PrimeNG 22 valida licencia por red: se fijó Angular 21 y se documentó la decisión",
    ],
    learnings: [
      "Separar hecho, contrato y mock deja claro qué parte de la pantalla es real y qué falta del backend",
      "Un único SessionStore como fuente de permisos evita lógica duplicada entre menú, rutas y botones",
      "La concurrencia optimista se diseña en el contrato y se refleja en la UI con recarga, no con bloqueos silenciosos",
      "Fijar el major del framework y documentar por qué convierte una restricción de licencia en una decisión explícita",
    ],
  },
  {
    id: "formas-valiosas",
    title: "Formas Valiosas · Gestión de eFV",
    description:
      "SPA para consultar y gestionar Formas Valiosas (eFV): solicitudes, segmentos, viajeros, historial, cruces de frontera y nomencladores.",
    fullDescription:
      "Aplicación Angular 8 de gestión y consulta de Formas Valiosas (eFV) para viajeros y solicitudes: búsqueda por eFV, solicitud, segmento y estado; listados de solicitudes, segmentos, viajeros e historial con filtros y exportación a Excel; detalle de viajero con datos de pasaporte, ciudadanía y fechas de venta, activación y expiración; y campos de seguimiento de cruce de frontera. Se apoya en el núcleo compartido nodachi (componentes, servicios de configuración, HTTP, guards y layout) y suma administración de usuarios, roles, permisos, auditorías, notificaciones e importación de datos, nomencladores de divisiones administrativas, motivos y tipos de visa, y un panel inicial con gráficos. El mantenimiento reciente modernizó la gestión de sesión (renovación de token single-flight y cierre por inactividad), añadió filtros por tipo de visa, seguridad por recurso en el menú y la lógica de cambio de contraseña.",
    year: 2026,
    role: "Desarrollo y mantenimiento frontend",
    duration: "Mantenimiento 2025–2026",
    impact: [
      "Gestión integral de Formas Valiosas (eFV): búsqueda, solicitudes, segmentos, viajeros, historial y cruce de frontera",
      "Renovación de sesión con refresh single-flight y cierre por inactividad sin estados inconsistentes",
      "Gráficos del panel inicial y filtros por tipo de visa incorporados sobre la aplicación en producción",
      "Administración y nomencladores completos sobre un núcleo compartido de componentes y servicios",
    ],
    features: [
      "Búsqueda de eFV por número, solicitud, segmento o estado",
      "Listados de solicitudes, segmentos, viajeros e historial con filtros y exportación a Excel",
      "Detalle de viajero con pasaporte, ciudadanía y fechas de venta, activación y expiración",
      "Nomencladores de provincias, municipios, motivos y tipos de visa",
      "Panel inicial con gráficos de solicitudes, eFV y segmentos por estado",
      "Administración: usuarios, roles, permisos, auditorías, notificaciones e importación de datos",
      "Gestión de sesión con refresh token y cambio de contraseña",
    ],
    technologies: [
      { name: "Angular", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Bootstrap", category: "frontend" },
      { name: "Angular Material", category: "frontend" },
      { name: "RxJS", category: "frontend" },
      { name: "Chart.js", category: "frontend" },
      { name: "Karma / Jasmine", category: "tools" },
      { name: "Docker", category: "tools" },
    ],
    stack: {
      lanes: [
        {
          label: "Interfaz",
          chips: [
            { name: "Angular", note: "8.2" },
            { name: "TypeScript", note: "3.5" },
            { name: "Bootstrap", note: "4" },
            { name: "Angular Material", note: "8" },
          ],
        },
        {
          label: "Datos y visualización",
          chips: [
            { name: "RxJS", note: "HTTP y sesión" },
            { name: "Chart.js", note: "gráficos del panel" },
            { name: "nodachi", note: "núcleo compartido" },
          ],
        },
        {
          label: "Verificación y entrega",
          chips: [
            { name: "Karma / Jasmine", note: "pruebas unitarias" },
            { name: "Docker", note: "contenedor y compose" },
          ],
        },
      ],
      links: [
        {
          label:
            "Angular consume la API con RxJS e interceptores de sesión; nodachi concentra componentes, configuración y guards",
          marks: ["Angular", "RxJS", "nodachi"],
        },
        {
          label:
            "Karma y Jasmine cubren la lógica y Docker empaqueta la aplicación para su despliegue",
          marks: ["Karma", "Docker"],
        },
      ],
      note: "Código corporativo privado: el expediente describe producto, stack y decisiones; no se publican fuentes ni demo.",
    },
    images: [
      "/projects/formas-valiosas/buscar-efv.png",
      "/projects/formas-valiosas/viajeros.png",
      "/projects/formas-valiosas/panel.png",
    ],
    status: "completed",
    context: "company",
    challenges: [
      "Tras un periodo largo de inactividad, la primera operación podía quedar colgada cuando el access token expiraba y la API respondía 401: se implementó renovación single-flight y se separó el refresh del flujo normal",
      "El interceptor debía ignorar explícitamente refresh y logout para que la renovación no se llamara a sí misma",
      "La búsqueda y los filtros de Formas Valiosas, solicitudes y segmentos conviven con paginación y exportación en un núcleo legado compartido",
      "Proteger el enlace de Formas Valiosas en el menú exigió integrar seguridad por recurso sin duplicar la lógica de sesión",
    ],
    learnings: [
      "Un 401 en una aplicación abierta mucho tiempo debe renovar o cerrar sesión de forma explícita, nunca dejar la interfaz colgada",
      "En un sistema legado, entender el núcleo compartido antes de tocar una pantalla evita duplicar componentes y servicios",
      "Mantener mejoras pequeñas y verificables permite evolucionar una aplicación en producción sin reescribirla",
      "Filtros y exportación son parte del flujo operativo diario, no un extra de la tabla",
    ],
  },
];

/** Orden curado de los expedientes que se muestran como destacados en la home. */
export const featuredProjectIds = [
  "ai-competency-map",
  "datys-tiendas",
  "certificacion-extranjeros",
  "sistema-devueltos",
] as const;

export const featuredProjects = featuredProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => project !== undefined);
