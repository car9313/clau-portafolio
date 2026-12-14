"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import {
  ArrowRight,
  Briefcase,
  FolderGit2,
  Mail,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../theme-toggle";
import { ScrollProgress } from "./scroll-progress";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { useActiveSection } from "@/lib/use-active-section";
import { site } from "@/data/site";

export type NavItem = { name: string; link: string; icon: LucideIcon };

/**
 * Cabecera FIJA, siempre visible — el port del patrón de tawa-landing que
 * sustituye la auto-ocultación anterior: al esconderse al bajar dejaba el
 * rail de progreso flotando con un hueco vacío (problema reportado, y más
 * aún en los expedientes, que no tienen anchors propios).
 *
 *  • Elevación progresiva: `scrollY > 24` ⇒ sombra.
 *  • Sección activa real (useActiveSection) con pastilla `layoutId` que se
 *    desliza entre enlaces, no según el último hash.
 *  • CTA "Hablemos" revelado solo cuando el hero sale del viewport; en
 *    expedientes siempre visible. El hueco se reserva (opacity, no retiro
 *    del nodo) para que el bloque derecho no salte.
 *  • Móvil (< lg): sin hamburguesa — la navegación vive en la barra inferior
 *    estilo amauta-web (`MobileBottomNav`).
 *
 * Nota de arquitectura: los items incluyen componentes (iconos) y las
 * funciones no viajan de un servidor a un Client Component. `navItems` se
 * recibe como prop desde el layout; para conservar los iconos sin romper la
 * serialización, cada item llega como `{ name, link }` (datos) y el icono se
 * resuelve aquí por posición (datos→UI), manteniendo data/index.ts serializable.
 */
/**
 * Icono por sección: los nombres de ancla son estables, así que la lista
 * puede viajar como datos serializables desde el layout (server) y el
 * componente (function) se resuelve aquí, en cliente.
 */
const ICONS: Record<string, LucideIcon> = {
  "#projects": FolderGit2,
  "#skills": Wrench,
  "#services": Briefcase,
  "#about": User,
  "#contact": Mail,
};

const iconFor = (link: string): LucideIcon => ICONS[link] ?? ArrowRight;

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: readonly { name: string; link: string }[];
  className?: string;
}) => {
  const pathname = usePathname() ?? "/";
  const onHome = pathname === "/";
  const reduced = useReducedMotion() === true;

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  const sectionIds = useMemo(
    () => navItems.map((item) => item.link.replace(/^#/, "")),
    [navItems],
  );
  const activeSection = useActiveSection(sectionIds);
  // En un expediente no hay secciones propias: la nav "pertenece" a Proyectos.
  const activeId = onHome ? activeSection : "projects";

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  // CTA progresivo: fuera de la home se muestra siempre (derivado, no estado);
  // en la home, cuando el hero sale del viewport lo decide el observer.
  const pastHero = !onHome || !heroVisible;

  useEffect(() => {
    if (!onHome) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [onHome]);

  const href = (link: string) => (onHome ? link : `/${link}`);

  // Datos (props) + UI (iconos) → items completos para la barra inferior.
  const resolvedItems = useMemo(
    () => navItems.map((item) => ({ ...item, icon: iconFor(item.link) })),
    [navItems],
  );

  const entrance = reduced
    ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : { initial: { y: -40, opacity: 0 }, animate: { y: 0, opacity: 1 } };

  return (
    <>
      <header
        className={cn(
          /*
           * Sin borde ni fondo hasta que hay scroll: con `bg-background/85`
           * sobre el glow del body, la barra quedaba como una banda de otra
           * luminosidad con borde duro a 64px (se notaba sobre todo en oscuro).
           * A partir del primer scroll sí necesita superficie propia.
           */
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
          scrolled && "shadow-lg shadow-black/10 dark:shadow-black/40",
          className,
        )}
      >
        <motion.nav
          {...entrance}
          transition={
            reduced ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
          aria-label="Navegación principal"
          className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
        >
          <Link
            href="/"
            className="shrink-0 rounded-sm font-mono text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            aria-label={`${site.name} — inicio`}
          >
            {site.name.toLowerCase()}
          </Link>

          {/* Escritorio: enlaces con indicador deslizante */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const section = item.link.replace(/^#/, "");
              const active = activeId === section;
              return (
                <li key={item.link}>
                  <Link
                    href={href(item.link)}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-md px-3 py-2 text-sm transition-colors duration-200",
                      "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      active
                        ? "font-medium text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.name}
                    {active && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                        transition={{
                          duration: reduced ? 0 : 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Escritorio: CTA progresivo + tema */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href={href("#contact")}
              aria-hidden={!pastHero}
              tabIndex={pastHero ? undefined : -1}
              className={cn(
                "group inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground",
                "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-primary/90",
                "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                pastHero
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none -translate-x-3 opacity-0",
              )}
            >
              Hablemos
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <ThemeToggle />
          </div>

          {/* Móvil/tablet: solo el toggle — la navegación es la barra inferior */}
          <div className="flex items-center lg:hidden">
            <ThemeToggle />
          </div>
        </motion.nav>

        {/* Hijo DIRECTO del header, no del nav (max-w-6xl): el riel de
            progreso debe medir el viewport entero, 0→100% reales. */}
        <ScrollProgress />
      </header>

      <MobileBottomNav
        navItems={resolvedItems}
        activeId={activeId}
        hrefFor={href}
      />
    </>
  );
};
