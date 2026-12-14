import { Fragment } from "react";

import type { ProjectStack as Stack, StackLink } from "@/types/project";

/** Resalta dentro del rótulo los nombres de tecnología que se le pasan. */
function withMarks(label: string, marks: string[] = []) {
  if (marks.length === 0) return label;
  const escaped = marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = label.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return parts.map((part, i) =>
    marks.includes(part) ? (
      <strong key={i} className="font-medium text-primary">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Connector({ label, marks }: StackLink) {
  return (
    <div className="flex h-11 items-center gap-3 pl-6">
      <span
        aria-hidden="true"
        className="h-full w-px shrink-0 bg-gradient-to-b from-primary/55 to-primary/20"
      />
      <p className="font-mono text-[11px] leading-snug text-muted-foreground">
        {withMarks(label, marks)}
      </p>
    </div>
  );
}

/**
 * Mapa de stack del expediente: carriles (interfaz, datos, verificación…) con
 * sus piezas y una flecha rotulada entre carril y carril.
 *
 * Reemplaza a la lista de chips agrupados por categoría: los mismos nombres,
 * pero dicen cómo se conectan. Cada carril es un `h3` para que el índice del
 * documento quede h2 (Stack tecnológico) → h3 (carril).
 */
export function ProjectStack({ stack }: { stack: Stack }) {
  return (
    <div className="mt-4">
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Cómo se conectan las piezas de este expediente, no sólo cuáles son.
      </p>

      <div className="mt-7">
        {stack.lanes.map((lane, index) => (
          <Fragment key={lane.label}>
            {index > 0 && stack.links[index - 1] && (
              <Connector {...stack.links[index - 1]} />
            )}
            <section
              aria-labelledby={`stack-lane-${index}`}
              className="rounded-lg border border-border bg-card/55 px-4 py-4 sm:px-5"
            >
              <h3
                id={`stack-lane-${index}`}
                className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground"
              >
                {lane.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {lane.chips.map((chip) => (
                  <li
                    key={chip.name}
                    className="inline-flex items-baseline gap-2 rounded-md border border-primary/25 bg-card px-2.5 py-1.5 font-mono text-xs text-foreground"
                  >
                    {chip.name}
                    {chip.note && (
                      <span className="text-[11px] text-muted-foreground">
                        {chip.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </Fragment>
        ))}
      </div>

      {stack.note && (
        <p className="mt-4 border-t border-border pt-3 font-mono text-[10.5px] leading-relaxed text-muted-foreground">
          {stack.note}
        </p>
      )}
    </div>
  );
}
