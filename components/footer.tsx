import { Send } from "lucide-react";

import SocialMediaIcons from "./SocialMediaIcons";
import { Button } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { socialMedia } from "../data";
import { site } from "@/data/site";

const Footer = () => {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Colaboración o proyecto")}`;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="w-full border-t border-border pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <Reveal y={14}>
            <p className="eyebrow mb-4">05 — Contacto</p>
            <h2 id="contact-title" className="section-title">
              Trabajemos juntos
            </h2>
            <p className="section-description">
              ¿Tienes una idea, un producto o un reto técnico? Escríbeme y
              vemos cómo convertirlo en una solución sólida, escalable y bien
              diseñada.
            </p>
            <p className="mt-6 font-mono text-sm text-muted-foreground">
              <a
                href={mailto}
                className="rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {site.email}
              </a>
            </p>
          </Reveal>

          <Reveal delay={80} y={14} className="flex flex-col items-start gap-4">
            <Button size="lg" asChild>
              <a href={mailto}>
                Envíame un email
                <Send className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <p className="max-w-md text-sm text-muted-foreground">
              Se abrirá tu cliente de correo con el asunto listo. Respondo en
              menos de un día hábil.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {site.fullName}
          </p>

          <SocialMediaIcons socialMedia={socialMedia} iconSize={20} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
