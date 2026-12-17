import type { ReactNode } from "react";

interface Props {
  /** Posición del encargo (1-based): se pinta como folio 01, 02… */
  index: number;
  title: string;
  summary: string;
  audience: string;
  deliverable: string;
  icon: ReactNode;
}

/**
 * Fila de encargo, no tarjeta. Sustituye al grid de 3 tarjetas idénticas con
 * CTA repetida (el patrón de "SaaS-card kit"): aquí la estructura es una
 * tabla implícita — folio / servicio / para quién / entrega — separada por
 * hairlines, en el mismo lenguaje que los expedientes. Una sola CTA vive al
 * final de la sección, no en cada fila.
 */
const ServiceRow = ({
  index,
  title,
  summary,
  audience,
  deliverable,
  icon,
}: Props) => {
  const folio = String(index).padStart(2, "0");

  return (
    <article className="grid gap-4 border-t border-border py-7 sm:py-8 lg:grid-cols-[3.25rem_1.15fr_1fr_1fr] lg:gap-8">
      <p
        aria-hidden="true"
        className="font-display text-3xl leading-none text-primary tabular-nums sm:text-4xl"
      >
        {folio}
      </p>

      <div>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary [&_svg]:size-4"
          >
            {icon}
          </span>
          <h3 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            {title}
          </h3>
        </div>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
          {summary}
        </p>
      </div>

      <div>
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-primary">
          Para quién
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          {audience}
        </p>
      </div>

      <div>
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-primary">
          Entrega
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          {deliverable}
        </p>
      </div>
    </article>
  );
};

export default ServiceRow;
