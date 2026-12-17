import { Code2, Gauge, ShieldCheck } from "lucide-react";
import ServiceRow from "../components/service-row";
import SectionTitle from "../components/section-title";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";

/**
 * Servicios como encargos que se pueden sostener con lo publicado en
 * /proyectos. La versión anterior (3 tarjetas idénticas con CTA repetida) se
 * sustituyó por una tabla de filas: folio, servicio, para quién y qué se
 * entrega. Hay UNA sola llamada a la acción al final de la sección.
 *
 * La sección entera vive en una banda invertida (`.band-invert` en
 * globals.css): es el único momento oscuro del tema claro y el contrapunto
 * de ritmo entre Proyectos y Habilidades.
 */
const services = [
  {
    title: "Desarrollo full-stack con React y Next.js",
    summary:
      "Aplicaciones web de principio a fin: interfaz en React y TypeScript, APIs en Node.js y despliegue sin promesas que el código no sostenga.",
    audience:
      "Productos que necesitan interfaz, datos y despliegue con una sola responsable técnica.",
    deliverable:
      "La aplicación funcionando, su suite de pruebas y un README con las decisiones.",
    icon: <Code2 />,
  },
  {
    title: "Migraciones y puertos de front-end",
    summary:
      "Puertos de lógica, no de código: viajan los contratos verificados y las decisiones de UX; la deuda del framework de origen no viaja.",
    audience:
      "Equipos atrapados en un front heredado que ya no quieren seguir manteniendo.",
    deliverable:
      "Paridad funcional verificada con pruebas y presupuesto de bundle en CI.",
    icon: <Gauge />,
  },
  {
    title: "Calidad y accesibilidad",
    summary:
      "Auditoría e implementación de pruebas, accesibilidad con axe y gates de CI: la calidad como regla verificable, no como intención.",
    audience:
      "Proyectos que ya existen y necesitan demostrar su calidad en lugar de prometerla.",
    deliverable:
      "Auditoría axe en navegador real, suite de pruebas y gates en CI.",
    icon: <ShieldCheck />,
  },
];

const Services = () => {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    "Hablemos de tu proyecto",
  )}`;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="band-invert relative scroll-mt-28 border-y border-border py-16 sm:py-24"
    >
      {/* Folio de agua: textura editorial, fuera del árbol accesible. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-4 select-none font-display text-[10rem] leading-none sm:right-10 sm:text-[16rem]"
        style={{ color: "var(--foreground)", opacity: 0.05 }}
      >
        03
      </span>

      <div className="section-container">
        <SectionTitle
          id="services-title"
          eyebrow="03 — Encargos"
          titlePart1="Servicios de"
          titlePart2="Desarrollo Web"
          description="Trabajo sobre lo que demuestro en los expedientes: puertos sin deuda, calidad con gates y full-stack con TypeScript."
        />

        <div className="border-b border-border">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 70} y={14}>
              <ServiceRow index={index + 1} {...service} />
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={80}
          y={10}
          className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-md text-sm text-muted-foreground text-pretty">
            ¿Tu caso no encaja en ninguna fila? Cuéntamelo igual: se empieza
            igual que un expediente, por lo que ya existe.
          </p>
          <Button asChild>
            <a href={mailto}>Hablemos de tu proyecto</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
