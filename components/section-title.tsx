import React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

interface SectionTitleProps {
  titlePart1: string;
  titlePart2: string;
  description: string;
  /** Rótulo de índice con regla: "01 — Expedientes". */
  eyebrow?: string;
  className?: string;
  /** Permite enlazar la sección con `aria-labelledby`. */
  id?: string;
}

/**
 * Encabezado de sección alineado a la izquierda. El anterior era `text-center`
 * para todo el sitio: la página completa era una columna centrada sin
 * jerarquía entre secciones.
 *
 * `titlePart2` se conserva como prop (cuatro consumidores + el `h2` del
 * footer) y se pinta en cursiva: el contraste es tipográfico, no de color —
 * el violeta queda para la palabra "comprobar" del h1 y para las acciones.
 *
 * Movimiento: eyebrow → título → descripción entran en cascada corta al
 * entrar en viewport, una sola vez (`Reveal`). El HTML sale visible; sin JS
 * o con reduced-motion se ve todo directo.
 */
const SectionTitle: React.FC<SectionTitleProps> = ({
  titlePart1,
  titlePart2,
  description,
  eyebrow,
  className = "",
  id,
}) => {
  return (
    <div className={cn("mb-10 sm:mb-14", className)}>
      {eyebrow && (
        <Reveal className="mb-4 sm:mb-5" delay={0} y={0}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={70} y={16} blur={3}>
        <h2 id={id} className="section-title">
          {titlePart1} <span className="italic">{titlePart2}</span>
        </h2>
      </Reveal>
      <Reveal delay={140} y={10}>
        <p className="section-description">{description}</p>
      </Reveal>
    </div>
  );
};

export default SectionTitle;
