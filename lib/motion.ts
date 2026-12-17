/**
 * Sistema de movimiento "evidencia". Reglas del presupuesto:
 *  • Máximo 1 elemento en movimiento continuo por pantalla (el grafo).
 *  • Los reveals que responden al scroll son pequeños y una sola vez:
 *    `components/ui/reveal.tsx` los arma solo tras montar y fuera de pantalla
 *    (el HTML sale visible; sin JS nada se oculta), y `app/globals.css`
 *    define las duraciones/offsets (`.reveal`, `.hero-word`, `.enter-up`).
 *    Nada de fade-and-slide repetido ni stagger en el índice de proyectos.
 *  • reduced-motion se respeta en tres capas: MotionProvider
 *    (transformaciones), este archivo (duraciones 0) y CSS global
 *    (transiciones y animaciones anuladas, incluidos delays).
 */

/** Curva firma: entrada rápida, asentamiento suave (tipo expo.out). */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Micro: hover, foco, apertura de elementos que responden a una acción. */
export const DURATION = {
  micro: 0.18,
  reveal: 0.4,
  orchestrated: 1.6,
} as const;

/*
 * Nota: aquí llegó a vivir `revealStagger` (fade + translateY con
 * delay = índice × retardo). Se eliminó con los expedientes apilados: el
 * retardo ligado a la posición en la lista hace que el contenido "se
 * desplace solo" al scrollear — el mismo fallo que DevBlog documenta en su
 * cuadrícula. El movimiento de la sección es ahora estructural (pila CSS
 * sticky, `globals.css`) y el contenido es visible sin JavaScript.
 */
