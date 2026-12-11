"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

import { heroMetrics } from "@/data/site";

/**
 * Métricas del hero que suben hasta su valor real una sola vez, al entrar en
 * viewport: el número "llegando" a la cifra es la idea de evidencia hecha
 * movimiento. Con prefers-reduced-motion se muestran los valores finales.
 */
function useCountUp(target: number, active: boolean, reduced: boolean) {
  const [value, setValue] = useState(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (reduced || !active) return;

    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic: los números se asientan, no se detienen en seco.
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [active, reduced, target]);

  // Con reduced-motion no se anima: se muestra el valor final directo.
  return reduced ? target : value;
}

function Metric({
  value,
  label,
  source,
}: {
  value: number;
  label: string;
  source: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion() ?? false;
  const shown = useCountUp(value, inView, reduced);

  return (
    <div ref={ref} className="flex items-baseline gap-3 border-l border-border pl-4">
      <span className="font-mono text-2xl font-bold text-foreground tabular-nums sm:text-3xl">
        {shown}
      </span>
      <span className="text-sm">
        <span className="block text-foreground">{label}</span>
        <span className="block font-mono text-xs text-muted-foreground">
          {source}
        </span>
      </span>
    </div>
  );
}

export function MetricStrip() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
      {heroMetrics.map((metric) => (
        <Metric
          key={metric.label}
          value={metric.value}
          label={metric.label}
          source={metric.source}
        />
      ))}
    </div>
  );
}
