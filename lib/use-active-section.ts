"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Qué sección está leyendo la persona ahora mismo. Port del patrón de
 * tawa-landing (scroll + rAF + ResizeObserver, sin IntersectionObserver para
 * que el orden del documento resuelva empates): una sección es activa cuando
 * su borde superior ya pasó la línea de la cabecera fija; gana la última que
 * lo cumplió (la más profunda).
 *
 * HEADER_OFFSET = 7rem, el mismo `scroll-margin-top` de `.section-container`:
 * al saltar a un ancla, la sección aterriza exactamente en esa línea y
 * cuenta como activa al instante.
 *
 * Devuelve "" mientras ninguna llegó a la línea (p. ej. en el hero).
 */
const HEADER_OFFSET = 112;

export function useActiveSection(ids: readonly string[]): string {
  const [activeId, setActiveId] = useState("");
  const activeIdRef = useRef(activeId);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    let raf = 0;

    const compute = () => {
      raf = 0;
      let current = "";
      for (const el of elements) {
        if (el.getBoundingClientRect().top - HEADER_OFFSET <= 1) {
          current = el.id;
        }
      }
      // La última sección (el footer #contact) puede no alcanzar jamás la
      // línea porque la página se acaba: al llegar al fondo, activarla.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        const last = elements[elements.length - 1];
        if (last) current = last.id;
      }
      if (current !== activeIdRef.current) {
        activeIdRef.current = current;
        setActiveId(current);
      }
    };

    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const observer = new ResizeObserver(onScroll);
    elements.forEach((el) => observer.observe(el));

    return () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, [ids]);

  return activeId;
}
