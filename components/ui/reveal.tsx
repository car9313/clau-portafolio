"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Retardo en ms para cascadas cortas (index × 70). */
  delay?: number;
  /** Desplazamiento vertical de entrada en px. Corto a propósito: 10–16. */
  y?: number;
  /** Desenfoque inicial en px (solo titulares; 0 en bloques). */
  blur?: number;
}

/**
 * Reveal de una sola pasada al entrar en viewport, SSR-seguro.
 *
 * El HTML se renderiza SIEMPRE visible: sin JS y antes de hidratar no hay
 * nada oculto. Tras montar, solo si el bloque está fuera del viewport y la
 * persona no pidió menos movimiento, se "arma" (opacity 0 + translate corto)
 * y un IntersectionObserver lo revela una única vez. Si ya está en pantalla
 * al cargar, no se anima: aparece directo.
 *
 * El presupuesto de movimiento de `lib/motion.ts` se respeta en tres capas:
 *  • aquí (no se arma con `prefers-reduced-motion` ni sin observer),
 *  • en CSS (`.reveal` se anula con la media query de reduced-motion),
 *  • y el resto del sitio sigue sin ganar elementos en movimiento continuo.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  blur = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const el = ref.current;
    if (!el) return;

    // El primer callback del observer dice si el bloque ya está en pantalla.
    // Si no lo está, se arma (queda oculto a la espera); cuando entre, se
    // revela una sola vez. Si ya estaba visible, no se toca: aparece directo.
    let armedOnce = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (armedOnce) setVisible(true);
          observer.disconnect();
          return;
        }
        if (!armedOnce) {
          armedOnce = true;
          setArmed(true);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const style = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
    "--reveal-blur": `${blur}px`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      style={style}
      className={cn("reveal", armed && "is-armed", visible && "is-visible", className)}
    >
      {children}
    </div>
  );
}
