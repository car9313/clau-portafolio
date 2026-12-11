"use client";

import { cn } from "@/lib/utils";
import type { NavItem } from "./floating-navbar";

/**
 * Navegación móvil: barra inferior fija, port del patrón `AppBottomBar` de
 * amauta-web — pero con los tokens del portafolio (fondo/foreground/ring
 * propios, labels mono, círculo primario en lugar del azul de amauta).
 *
 * Ideas que se traen y por qué funcionan:
 *  • El indicador es UN único nodo absoluto que viaja con translateX entre
 *    columnas (no un nodo por item): así puede animarse sin recrearse.
 *  • El icono activo se oculta dentro del círculo: un solo foco de atención.
 *  • `pb-[env(safe-area-inset-bottom)]`: no choca con el gesto home de iOS.
 *  • Press state que no mueve el layout ajeno (translate/scale propios).
 *  • `motion-reduce:transition-none` en indicador y items.
 */
export function MobileBottomNav({
  navItems,
  activeId,
  hrefFor,
}: {
  navItems: NavItem[];
  activeId: string;
  hrefFor: (link: string) => string;
}) {
  const count = navItems.length;
  const activeIndex = navItems.findIndex(
    (item) => item.link.replace(/^#/, "") === activeId,
  );
  const ActiveIcon = activeIndex >= 0 ? navItems[activeIndex].icon : null;

  return (
    <nav
      aria-label="Secciones"
      className="fixed bottom-0 left-0 z-50 w-full border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="relative">
        {/* Indicador único: viaja entre columnas. */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-0 top-0 h-full",
            "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          )}
          style={{
            width: `${100 / count}%`,
            transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
            opacity: activeIndex >= 0 ? 1 : 0,
          }}
        >
          <span className="absolute left-1/2 top-0 grid size-12 -translate-x-1/2 -translate-y-4 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-background [&_svg]:size-5">
            {ActiveIcon ? <ActiveIcon aria-hidden="true" /> : null}
          </span>
        </div>

        <ul
          className="grid h-16"
          style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
        >
          {navItems.map((item, index) => {
            const active = index === activeIndex;
            const ItemIcon = item.icon;
            return (
              <li key={item.link}>
                <a
                  href={hrefFor(item.link)}
                  aria-label={item.name}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex h-full flex-col items-center justify-center gap-1",
                    "transition-[translate,scale] duration-150 ease-out active:translate-y-[2px] active:scale-[0.98] motion-reduce:transition-none",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                  )}
                >
                  <ItemIcon
                    className={cn(
                      "size-5 transition-colors duration-150",
                      active ? "opacity-0" : "text-muted-foreground group-hover:text-foreground",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "font-mono text-[11px] leading-none transition-colors duration-150",
                      active
                        ? "font-bold text-primary"
                        : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
