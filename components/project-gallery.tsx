"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ProjectImage } from "@/components/project-image";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

/**
 * Carrusel del expediente: siempre navegable con botones (el swipe táctil es
 * una mejora, nunca el único camino). Anuncia la posición a lectores de
 * pantalla y cambia de imagen con las flechas del teclado.
 */
export function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const reduced = useReducedMotion() ?? false;

  const prev = () => setIndex((current) => (current - 1 + total) % total);
  const next = () => setIndex((current) => (current + 1) % total);

  useEffect(() => {
    if (total <= 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest("button, a, input, textarea, select")) {
        return;
      }
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  if (total === 0) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border">
        <ProjectImage src={undefined} alt="" fallbackLabel={`Sin capturas de ${title}`} />
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-md border border-border">
      <div className="relative aspect-video bg-muted">
        <motion.div
          key={index}
          initial={reduced ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <ProjectImage
            src={images[index]}
            alt={`${title}: captura ${index + 1} de ${total}`}
            fallbackLabel={`Captura ${index + 1} de ${total} no disponible`}
            sizes="(min-width: 1024px) 1024px, 100vw"
            priority={index === 0}
          />
        </motion.div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {images.map((image, dotIndex) => (
                <button
                  key={`${image}-${dotIndex}`}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Ir a la imagen ${dotIndex + 1}`}
                  aria-current={dotIndex === index ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60",
                    dotIndex === index
                      ? "w-6 bg-primary"
                      : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70",
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-4 border-t border-border bg-card px-4 py-2">
        <p className="font-mono text-xs text-muted-foreground">
          {index + 1} / {total}
        </p>
        <p role="status" aria-live="polite" className="sr-only">
          Imagen {index + 1} de {total}
        </p>
      </figcaption>
    </figure>
  );
}
