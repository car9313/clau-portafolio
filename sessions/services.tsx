import { Code2, Gauge, ShieldCheck } from "lucide-react";
import CardServices from "../components/card-services";
import SectionTitle from "../components/section-title";
import { site } from "@/data/site";

/**
 * Servicios que Claudia puede sostener con lo publicado en /proyectos:
 * el anterior bloque era lorem ipsum en inglés con la "X" repetida como
 * icono — contenido que contradice la promesa del portafolio.
 */
const mailto = (asunto: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(asunto)}`;

const services = [
  {
    title: "Desarrollo full-stack con React y Next.js",
    description:
      "Aplicaciones web de principio a fin: interfaces en React/TypeScript, APIs en Node.js y despliegue sin promesas que el código no sostenga.",
    details: ["React 19 · Next.js · TypeScript", "APIs REST y GraphQL", "Design systems con tokens"],
    icon: <Code2 className="size-5" aria-hidden="true" />,
    href: mailto("Proyecto de desarrollo full-stack"),
  },
  {
    title: "Migraciones y puertos de front-end",
    description:
      "Puertos de lógica — no de código — entre frameworks: viajan los contratos verificados y las decisiones de UX, no la deuda acumulada.",
    details: ["Angular → React demostrado", "MSW + fixtures reales", "Presupuestos de bundle en CI"],
    icon: <Gauge className="size-5" aria-hidden="true" />,
    href: mailto("Migración de front-end"),
  },
  {
    title: "Calidad y accesibilidad",
    description:
      "Auditoría e implementación de pruebas, accesibilidad axe y gates de CI: la calidad como regla verificable, no como intención.",
    details: ["Auditoría axe en navegador real", "Suites unit + e2e (Playwright)", "6 gates de CI como en AI Competency Map"],
    icon: <ShieldCheck className="size-5" aria-hidden="true" />,
    href: mailto("Auditoría de calidad y accesibilidad"),
  },
];

const Services = () => {
  return (
    <section id="services" aria-labelledby="services-title" className="section-container py-16 sm:py-24">
      <SectionTitle
        id="services-title"
        titlePart1="Servicios de"
        titlePart2="Desarrollo Web"
        description="Trabajo sobre lo que demuestro en los expedientes: puertos sin deuda, calidad con gates y full-stack con TypeScript."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <CardServices key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
