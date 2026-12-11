"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * El grafo vivo. Tres capas:
 *  1. Entrada orquestada: aristas dibujadas en orden topológico (intocada).
 *  2. Interacción (hover, foco TECLADO y tap): el nodo activo enciende su
 *     cadena de dependencias, atenúa el resto y define en la leyenda fija
 *     qué es esa pieza del stack (glosario, no métricas). El hover nunca es
 *     el único camino (WCAG: no revelar la única acción en hover).
 *  3. Vida ambiental: UN pulso viajero recorre ts→pruebas→ci y next→ci en
 *     bucle; se detiene al hacer hover, salir del viewport, ocultar la
 *     pestaña o con reduced-motion (presupuesto: un solo elemento continuo).
 *
 * Magnetismo: los nodos cercanos al cursor se desplazan ≤4px hacia él
 * (pull ×0.3 clampado, transform-only sobre refs, sin re-render por frame).
 * Con reduced-motion: sin pulso, sin magnetismo; la interacción sigue viva
 * por color/opacidad/leyenda.
 */

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  layer: 0 | 1 | 2;
  /**
   * Glosario del stack: cada caption define QUÉ ES la tecnología, en lenguaje
   * llano. A propósito no son métricas ni afirmaciones sobre los expedientes
   * (eso vive en la franja de datos del hero y en /proyectos/[id], donde sí
   * hay fuente que las defienda). Una definición no requiere defensa; una
   * cifra, sí. El aria-label de cada nodo hereda este texto.
   */
  caption: string;
};

const NODES: Node[] = [
  { id: "ts", label: "TypeScript", x: 84, y: 66, layer: 0, caption: "JavaScript con tipos estáticos que se validan al compilar" },
  { id: "http", label: "HTTP / APIs", x: 248, y: 54, layer: 0, caption: "el protocolo y los contratos por los que viajan los datos entre cliente y servidor" },
  { id: "render", label: "Renderizado", x: 408, y: 70, layer: 0, caption: "el proceso de convertir datos en HTML, en el servidor o en el navegador" },

  { id: "react", label: "React", x: 120, y: 208, layer: 1, caption: "biblioteca de interfaces basada en componentes y estado" },
  { id: "node", label: "Node.js", x: 300, y: 198, layer: 1, caption: "runtime de JavaScript fuera del navegador: ejecuta builds y servidores" },
  { id: "a11y", label: "Accesibilidad", x: 452, y: 214, layer: 1, caption: "que cualquier persona pueda usar la interfaz: teclado, lector de pantalla y contraste" },

  { id: "next", label: "Next.js", x: 176, y: 348, layer: 2, caption: "framework de React con rutas, render en servidor y exportación estática" },
  { id: "tests", label: "Pruebas", x: 344, y: 336, layer: 2, caption: "pruebas automatizadas: unitarias, de integración y de extremo a extremo" },
  { id: "ci", label: "CI / Gates", x: 260, y: 432, layer: 2, caption: "automatización que valida cada cambio: tipos, lint, tests y build" },
];

const EDGES: Array<[string, string]> = [
  ["ts", "react"],
  ["http", "node"],
  ["render", "a11y"],
  ["ts", "tests"],
  ["react", "next"],
  ["node", "next"],
  ["react", "tests"],
  ["a11y", "tests"],
  ["next", "ci"],
  ["tests", "ci"],
];

const NODE_BY_ID = Object.fromEntries(NODES.map((node) => [node.id, node]));

const EDGE_DRAW = 0.55;
const EDGE_STEP = 0.12;
const MAGNET_RADIUS = 110; // unidades del viewBox
const MAGNET_PULL = 4; // px máximo de desplazamiento

function readyTime(nodeId: string): number {
  const incoming = EDGES.filter(([, to]) => to === nodeId);
  if (incoming.length === 0) return 0.15;
  const lastEdge = Math.max(
    ...incoming.map(([, to]) => EDGES.findIndex(([, target]) => target === to)),
  );
  return 0.2 + lastEdge * EDGE_STEP + EDGE_DRAW;
}

function edgePath(from: Node, to: Node): string {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
}

/** Caminos del pulso viajero (dos fases encadenadas, sin salto "M"). */
const PULSE_PHASES = [
  "M 84 66 C 84 201 344 201 344 336 C 344 384 260 384 260 432", // ts → pruebas → ci
  "M 176 348 C 176 390 260 390 260 432", // next → ci
];

const supportsOffsetPath = () =>
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("offset-path", 'path("M 0 0 L 1 1")');

export function HeroGraph({ className }: { className?: string }) {
  const reduced = useReducedMotion() === true;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const magnetRefs = useRef<Array<SVGGElement | null>>([]);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const offsets = useRef(NODES.map(() => ({ x: 0, y: 0 })));
  const rafId = useRef<number | null>(null);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [ambientOn, setAmbientOn] = useState(false);

  // El pulso solo corre en reposo: pestaña visible, grafo en pantalla y sin
  // nodo activo (las tres condiciones del dataset).
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduced) return;

    let onscreen = false;
    let visible = !document.hidden;

    const sync = () => setAmbientOn(onscreen && visible && !activeId);
    const onVisibility = () => {
      visible = !document.hidden;
      sync();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(svg);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, activeId]);

  // Magnetismo: un solo bucle rAF que acerca los nodos al cursor (≤4px) y los
  // devuelve con suavizado. Escribe transforms directo sobre refs: cero
  // re-renders por frame.
  const startMagnetLoop = useCallback(() => {
    if (reduced || rafId.current !== null) return;

    const tick = () => {
      const svg = svgRef.current;
      const p = pointer.current;
      if (!svg) {
        rafId.current = requestAnimationFrame(tick);
        return;
      }

      NODES.forEach((node, i) => {
        let tx = 0;
        let ty = 0;
        if (p) {
          const dx = p.x - node.x;
          const dy = p.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAGNET_RADIUS && dist > 0.001) {
            const pull = (1 - dist / MAGNET_RADIUS) * MAGNET_PULL * 0.3;
            tx = (dx / dist) * pull * (MAGNET_RADIUS / 3);
            ty = (dy / dist) * pull * (MAGNET_RADIUS / 3);
            tx = Math.max(-MAGNET_PULL, Math.min(MAGNET_PULL, tx));
            ty = Math.max(-MAGNET_PULL, Math.min(MAGNET_PULL, ty));
          }
        }
        const cur = offsets.current[i];
        cur.x += (tx - cur.x) * 0.18;
        cur.y += (ty - cur.y) * 0.18;
        const el = magnetRefs.current[i];
        if (el) {
          if (Math.abs(cur.x) < 0.01 && Math.abs(cur.y) < 0.01) {
            el.style.transform = "";
          } else {
            el.style.transform = `translate(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px)`;
          }
        }
      });
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
  }, [reduced]);

  const stopMagnetLoop = useCallback(() => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    offsets.current = NODES.map(() => ({ x: 0, y: 0 }));
    magnetRefs.current.forEach((el) => {
      if (el) el.style.transform = "";
    });
  }, []);

  useEffect(() => () => stopMagnetLoop(), [stopMagnetLoop]);

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (reduced) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    pointer.current = {
      x: ((event.clientX - rect.left) * 520) / rect.width,
      y: ((event.clientY - rect.top) * 480) / rect.height,
    };
    startMagnetLoop();
  };

  const handlePointerLeave = () => {
    pointer.current = null;
    // el bucle se detiene solo cuando los offsets vuelven a 0 vía stopMagnet
    // diferido: para no dejar un rAF eterno, lo paramos tras la relajación.
    window.setTimeout(() => {
      if (!pointer.current) stopMagnetLoop();
    }, 600);
  };

  const neighbors = useMemo(() => {
    if (!activeId) return null;
    const edgeKeys = new Set<string>();
    const ids = new Set<string>([activeId]);
    for (const [from, to] of EDGES) {
      if (from === activeId || to === activeId) {
        edgeKeys.add(`${from}-${to}`);
        ids.add(from);
        ids.add(to);
      }
    }
    return { edgeKeys, ids };
  }, [activeId]);

  const activeNode = activeId ? NODE_BY_ID[activeId] : null;
  const pulseOn = ambientOn && supportsOffsetPath();

  return (
    <div className={cn("flex flex-col", className)}>
      <svg
        ref={svgRef}
        viewBox="0 0 520 480"
        className="h-auto w-full select-none"
        role="group"
        aria-label="Grafo interactivo de habilidades: cada nodo describe qué es al recibir foco"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={(event) => {
          // tocar fuera de un nodo desactiva el foco (alternativa al hover)
          if (!(event.target as Element).closest("[data-node-id]")) {
            setActiveId(null);
          }
        }}
      >
        {EDGES.map(([from, to], index) => {
          const a = NODE_BY_ID[from];
          const b = NODE_BY_ID[to];
          const key = `${from}-${to}`;
          const inChain = neighbors ? neighbors.edgeKeys.has(key) : null;
          const delay = 0.2 + index * EDGE_STEP;
          // Los trazos dinámicos van en `animate`, no en `style`: los motion
          // components fijan su style al montar y luego no reflejan cambios
          // del prop (las etiquetas normales sí; los paths no — verificado).
          return (
            <motion.path
              key={key}
              d={edgePath(a, b)}
              fill="none"
              className="stroke-primary"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0, strokeOpacity: 0.35 }}
              animate={{
                pathLength: 1,
                strokeOpacity:
                  inChain === null ? 0.35 : inChain ? 0.95 : 0.12,
                strokeWidth: inChain ? 2.5 : 1.5,
              }}
              transition={{
                pathLength: {
                  duration: EDGE_DRAW,
                  delay: reduced ? 0 : delay,
                  ease: "easeInOut",
                },
                default: { duration: 0.2, ease: "easeOut" },
              }}
            />
          );
        })}

        {NODES.map((node, index) => {
          const isResult = node.layer === 2;
          const isActive = activeId === node.id;
          const related = neighbors ? neighbors.ids.has(node.id) : null;
          const delay = reduced ? 0 : readyTime(node.id);
          return (
            <g
              key={node.id}
              ref={(el) => {
                magnetRefs.current[index] = el;
              }}
              style={{ willChange: "transform" }}
            >
              <motion.g
                initial={reduced ? undefined : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              >
                <g
                  data-node-id={node.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  aria-label={`${node.label}: ${node.caption}`}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setActiveId(node.id)}
                  onMouseLeave={() => setActiveId((c) => (c === node.id ? null : c))}
                  onFocus={() => setActiveId(node.id)}
                  onBlur={() => setActiveId((c) => (c === node.id ? null : c))}
                  onClick={() =>
                    setActiveId((c) => (c === node.id ? null : node.id))
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setActiveId(null);
                      (event.target as SVGGElement).blur();
                    }
                  }}
                >
                  {/* hit area generosa (≥40px) sobre el nodo */}
                  <circle cx={node.x} cy={node.y} r={22} fill="transparent" />

                  {isActive && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={16}
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth={2}
                      strokeOpacity={0.7}
                    />
                  )}
                  {isResult && !isActive && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={14}
                      className="fill-primary/10"
                      style={{
                        opacity: related === false ? 0.3 : 1,
                        transition: "opacity 200ms ease",
                      }}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 8 : isResult ? 7 : 5}
                    className={isResult ? "fill-primary" : "fill-primary/60"}
                    stroke="var(--background)"
                    strokeWidth={2}
                    style={{
                      opacity: related === false ? 0.3 : 1,
                      transition: "opacity 200ms ease, r 200ms ease",
                    }}
                  />
                  <text
                    x={node.x}
                    y={node.y - (isResult ? 22 : 16)}
                    textAnchor="middle"
                    className={cn(
                      "font-mono text-[13px]",
                      isActive
                        ? "fill-primary font-semibold"
                        : "fill-foreground",
                    )}
                    style={{
                      opacity: related === false ? 0.3 : 1,
                      transition: "opacity 200ms ease",
                    }}
                  >
                    {node.label}
                  </text>
                </g>
              </motion.g>
            </g>
          );
        })}

        {/* Pulso viajero: el único elemento en movimiento continuo. */}
        {pulseOn &&
          PULSE_PHASES.map((path, phase) => (
            <motion.circle
              key={path}
              r={3}
              className="fill-primary"
              style={{
                offsetPath: `path("${path}")`,
                offsetRotate: "0deg",
              }}
              initial={{ offsetDistance: "0%", opacity: 0 }}
              animate={{
                offsetDistance: ["0%", "100%"],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                offsetDistance: {
                  duration: 7,
                  ease: "easeInOut",
                  repeat: Infinity,
                  // Las dos fases se alternan: 7 s en tránsito + 7 s en pausa
                  // por fase ⇒ el pulso cruza la cadena cada 14 s (cadencia
                  // de calma, no de notificación).
                  repeatDelay: 7,
                  delay: phase * 7,
                },
                opacity: {
                  duration: 7,
                  times: [0, 0.12, 0.88, 1],
                  repeat: Infinity,
                  repeatDelay: 7,
                  delay: phase * 7,
                },
              }}
            />
          ))}
      </svg>

      {/*
       * Leyenda con altura reservada: cambiar el texto nunca desplaza el
       * layout. aria-live avisa a lectores de pantalla la explicación del
       * nodo enfocado (que además viaja en su aria-label).
       */}
      <p
        aria-live="polite"
        className="mt-4 flex min-h-10 items-start gap-2 text-sm text-muted-foreground"
      >
        <span
          aria-hidden="true"
          className={cn(
            "mt-1 size-2 shrink-0 rounded-full transition-colors duration-200",
            activeNode ? "bg-primary" : "bg-border",
          )}
        />
        {activeNode ? (
          <span>
            <span className="font-mono font-semibold text-foreground">
              {activeNode.label}
            </span>
            {": "}
            {activeNode.caption}
          </span>
        ) : (
          <span>
            Explora el grafo: pasa el cursor, toca o pulsa Tab sobre un nodo
            y verás qué es cada pieza del stack.
          </span>
        )}
      </p>
    </div>
  );
}
