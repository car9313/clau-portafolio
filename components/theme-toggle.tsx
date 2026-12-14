"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

/**
 * Usa el ThemeProvider de next-themes (que ya envuelve el layout) en lugar de
 * manipular `documentElement` a mano. La versión anterior partía de un estado
 * `"light"` fijo: en un sitio cargado en oscuro, el primer clic no hacía nada.
 *
 * `mounted` vía useSyncExternalStore (no setState en un effect): `resolvedTheme`
 * solo es fiable en cliente, y esto evita el error de hidratación.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isDark = resolvedTheme === "dark";
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Cambiar tema"
      title={
        mounted ? (isDark ? "Activar tema claro" : "Activar tema oscuro") : undefined
      }
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {/*
       * Los dos íconos se renderizan siempre y decide el CSS
       * (`dark:` responde a la clase que pone next-themes). Así el primer
       * paint ya muestra el ícono correcto, sin botón vacío, sin salto de
       * layout y sin depender de `mounted`.
       */}
      <Moon className="size-5 text-primary dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-5 text-primary dark:block" aria-hidden="true" />
    </Button>
  );
}
