import { ArrowRight, Download, Github } from "lucide-react";

import { HeroGraph } from "@/components/hero-graph";
import { MetricStrip } from "@/components/metric-strip";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

/**
 * Hero "ingeniería de evidencia": abre con lo más característico del asunto —
 * el grafo de competencias por prerrequisitos, interpretado del AI Competency
 * Map — y un titular que afirma algo comprobable, no un lema. Todo alineado a
 * la izquierda; el movimiento corre a cargo del grafo (una sola vez).
 *
 * El botón de CV solo existe si el archivo existe (`site.cvUrl`): enlazar a
 * `/cv.pdf` sin archivo era un 404 en el CTA principal.
 */
const Hero = () => {
  return (
    <section
      id="hero"
      className="section-container flex min-h-[calc(100svh-5rem)] flex-col justify-center pt-24 pb-12 sm:pt-32 sm:pb-16"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <p className="eyebrow">{site.headline}</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight text-balance sm:mt-5 sm:text-6xl lg:text-7xl">
            Software cuya calidad se puede{" "}
            <span className="italic text-primary">comprobar</span>.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:mt-6 sm:text-lg">
            Ingeniera de Software especializada en desarrollo Full-Stack con
            React, Next.js y arquitecturas modernas. Cada proyecto de este
            portafolio trae sus pruebas, su accesibilidad auditada y las
            decisiones que lo sostienen.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <Button size="lg" asChild>
              <a href="#projects">
                Ver proyectos
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            {site.cvUrl && (
              <Button size="lg" variant="outline" asChild>
                <a href={site.cvUrl} download="Claudia-Alfonso-CV.pdf">
                  Descargar CV
                  <Download className="size-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            <Button
              size="lg"
              variant="link"
              className="px-0 text-primary underline-offset-4 hover:underline"
              asChild
            >
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/car9313
                <Github className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <HeroGraph className="mx-auto w-full max-w-md lg:max-w-none" />
      </div>

      <div className="mt-10 border-t border-border pt-8 sm:mt-14 sm:pt-10">
        <MetricStrip />
      </div>
    </section>
  );
};

export default Hero;
