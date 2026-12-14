import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  titlePart1: string;
  titlePart2: string;
  description: string;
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
 * footer) pero ya no se pinta en violeta: el acento marcaba una palabra en los
 * cinco títulos y dejaba de señalar nada. El violeta queda para la palabra
 * "comprobar" del h1 y para las acciones.
 */
const SectionTitle: React.FC<SectionTitleProps> = ({
  titlePart1,
  titlePart2,
  description,
  className = "",
  id,
}) => {
  return (
    <div className={cn("mb-10 sm:mb-14", className)}>
      <h2 id={id} className="section-title">
        {titlePart1} {titlePart2}
      </h2>
      <p className="section-description">{description}</p>
    </div>
  );
};

export default SectionTitle;
