"use client";

import {
  useReducedMotion,
  useScroll,
  useSpring,
  motion,
} from "motion/react";

/**
 * Hilo de progreso de lectura pegado al borde inferior de la cabecera
 * (patrón de tawa-landing, simplificado: sin punto viajero). Vive DENTRO del
 * header a propósito: el anterior rail suelto en `top-16` quedaba flotando
 * solo cuando la barra se ocultaba — el "espacio vacío" reportado.
 */
export function ScrollProgress() {
  const reduced = useReducedMotion() === true;
  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  // Bajo reduced-motion el valor crudo sigue el scroll sin el rebote del
  // muelle: la línea informa, no anima.
  const source = reduced ? scrollYProgress : spring;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
    >
      {/* Pista visible desde el píxel cero: sin contexto, un fill en scaleX(0)
          es literalmente invisible y la línea "aparece de la nada". */}
      <div className="absolute inset-0 bg-border/50" />
      <motion.div
        style={{ scaleX: source }}
        className="relative h-full w-full origin-left bg-primary"
      />
    </div>
  );
}
