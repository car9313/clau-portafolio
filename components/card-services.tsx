import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  details: string[];
  icon: ReactNode;
  href: string;
}

/**
 * Tarjeta de servicio con tokens del sistema. La versión anterior usaba
 * clases inexistentes (`text-designColor`, `font-titleFont`) y gradientes
 * indigo hardcodeados: ni se aplicaban ni pertenecían a la paleta.
 * Cada tarjeta describe algo que sí se está haciendo (ver /proyectos).
 */
const CardServices = ({ title, description, details, icon, href }: Props) => {
  return (
    <a
      href={href}
      className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-5 text-lg font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
        {description}
      </p>
      <ul className="mt-4 space-y-1.5">
        {details.map((item) => (
          <li key={item} className="flex items-start gap-2 font-mono text-xs text-muted-foreground">
            <span aria-hidden="true" className="mt-1 size-1 shrink-0 rounded-full bg-primary/70" />
            {item}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">
        Hablemos de tu caso
        <ArrowUpRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </a>
  );
};

export default CardServices;
