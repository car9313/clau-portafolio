"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/utils";
import { timelineEntries } from "@/data/timeline";

/**
 * Timeline del expediente "Sobre mí". Cambios sobre la versión anterior:
 *  • Datos reales desde `data/timeline.ts` (antes: "Flowers & Saints",
 *    "Jane Doe" — contenido placeholder de otra web).
 *  • El contenido se pinta visible por defecto: antes cada tarjeta nacía con
 *    `opacity: 0` a la espera del scroll, y la sección entera quedaba vacía
 *    si el reveal no llegaba a dispararse.
 *  • Una sola columna en móvil (antes la retícula alternada colapsaba).
 *  • La línea de progreso se liga al scroll (es el único movimiento de esta
 *    sección); cada hito ya cuenta lo suyo y enlaza a su expediente.
 */
export default function Timeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Riel: hairline estructural. Móvil: a la izquierda; escritorio: al centro. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-2 left-[7px] w-px bg-border sm:left-1/2 sm:-translate-x-1/2"
      >
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-primary/50"
        />
      </div>

      <ol className="space-y-8 sm:space-y-10">
        {timelineEntries.map((event, index) => {
          const isLeft = index % 2 === 0;
          return (
            <li
              key={`${event.year}-${event.title}`}
              className={cn(
                "relative pl-8",
                // En sm+ la tarjeta ocupa la mitad del ancho, alternando lado.
                isLeft ? "sm:mr-auto sm:pr-10" : "sm:ml-auto sm:pl-10",
                "sm:w-1/2",
              )}
            >
              {/* Nodo sobre el riel */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-3 size-[15px] rounded-full border-[3px] border-primary bg-background",
                  isLeft
                    ? "sm:left-full sm:-translate-x-1/2"
                    : "sm:left-0 sm:-translate-x-1/2",
                )}
              />
              <div className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40">
                <p className="font-mono text-sm font-semibold text-primary">
                  {event.year}
                </p>
                <h3 className="mt-1 font-display text-xl leading-tight tracking-tight text-card-foreground sm:text-2xl">
                  {event.href ? (
                    <Link
                      href={event.href}
                      className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      {event.title}
                    </Link>
                  ) : (
                    event.title
                  )}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90 text-pretty">
                  {event.description}
                </p>
                <p className="mt-2 text-sm text-muted-foreground text-pretty">
                  {event.details}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
