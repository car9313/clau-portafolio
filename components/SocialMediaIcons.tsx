import React from "react";
import { cn } from "@/lib/utils";

interface SocialMediaItem {
  id: string;
  /** lucide expone width/height numéricos en sus props. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Icon: React.ComponentType<{ className?: string } & any>;
  url: string;
  name: string;
}

interface SocialMediaIconsProps {
  socialMedia: SocialMediaItem[];
  /** Píxeles reales del icono. */
  iconSize?: number;
  className?: string;
}

/**
 * Correcciones sobre la versión anterior:
 *  • El tamaño se pasa como `width`/`height` al SVG. Antes se construía el
 *    classname en runtime (`w-${iconSize}`): Tailwind escanea el fuente en
 *    estático, nunca generaba la clase y el prop se ignoraba en silencio.
 *  • `group` en el enlace para que `group-hover:scale-110` funcione (antes no
 *    existía el padre con `group`, el hover era código muerto).
 *  • `mailto:` no abre pestaña nueva; los enlaces externos sí, con el aviso
 *    en el nombre accesible.
 */
const SocialMediaIcons: React.FC<SocialMediaIconsProps> = ({
  socialMedia,
  iconSize = 20,
  className = "",
}) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socialMedia.map(({ id, Icon, url, name }) => {
        const isMail = url.startsWith("mailto:");
        return (
          <a
            key={id}
            href={url}
            {...(isMail
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className={cn(
              "group flex items-center justify-center rounded-md border border-border",
              "bg-card p-2.5 text-muted-foreground transition-all duration-200",
              "hover:border-primary/40 hover:text-primary",
              "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
            )}
            aria-label={
              isMail ? `Escribir a ${name}` : `${name} (abre en una pestaña nueva)`
            }
            title={name}
          >
            <Icon
              className="transition-transform duration-200 group-hover:scale-110"
              width={iconSize}
              height={iconSize}
            />
          </a>
        );
      })}
    </div>
  );
};

export default SocialMediaIcons;
