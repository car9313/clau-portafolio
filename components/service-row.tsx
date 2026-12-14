import type { ReactNode } from "react";

interface Props {
  title: string;
  summary: string;
  audience: string;
  deliverable: string;
  icon: ReactNode;
}

/**
 * Fila de encargo, no tarjeta. Sustituye al grid de 3 tarjetas idénticas con
 * CTA repetida (el patrón de "SaaS-card kit"): aquí la estructura es una
 * tabla implícita — servicio / para quién / entrega — separada por hairlines,
 * en el mismo lenguaje que los expedientes. Una sola CTA vive al final de la
 * sección, no en cada fila.
 */
const ServiceRow = ({ title, summary, audience, deliverable, icon }: Props) => {
  return (
    <article className="grid gap-5 border-t border-border py-7 sm:py-8 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-10">
      <div>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary [&_svg]:size-4"
          >
            {icon}
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h3>
        </div>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
          {summary}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-foreground">Para quién</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
          {audience}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-foreground">Entrega</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
          {deliverable}
        </p>
      </div>
    </article>
  );
};

export default ServiceRow;
