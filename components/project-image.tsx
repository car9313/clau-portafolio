"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface ProjectImageProps {
  src: string | undefined;
  alt: string;
  fallbackLabel: string;
  className?: string;
  sizes?: string;
  onLoad?: () => void;
  priority?: boolean;
}

/**
 * Imagen con estado de error propio: si la imagen no responde (red
 * corporativa, proxy…) se muestra un marcador en lugar de un skeleton
 * infinito. `fill` exige un contenedor relativo con altura definida.
 */
export function ProjectImage({
  src,
  alt,
  fallbackLabel,
  className,
  sizes,
  onLoad,
  priority,
}: ProjectImageProps) {
  const [hasFailed, setHasFailed] = useState(false);

  if (!src || hasFailed) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted p-4 text-center">
        <ImageOff className="size-6 text-muted-foreground" aria-hidden="true" />
        <span className="text-xs text-muted-foreground">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={cn("object-cover", className)}
      onLoad={onLoad}
      onError={() => setHasFailed(true)}
    />
  );
}
