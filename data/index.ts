import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "./site";

/**
 * Navegación del sitio. El orden sigue el orden real de las secciones en la
 * página (Proyectos → Habilidades → Servicios → Sobre mí → Contacto), para que
 * el menú no prometa un recorrido distinto al que existe.
 *
 * IMPORTANTE: viaja del layout (server) al FloatingNav (client), así que solo
 * contiene datos serializables. Los iconos los resuelve el cliente por ancla.
 */
export const navItems: { name: string; link: string }[] = [
  { name: "Proyectos", link: "#projects" },
  { name: "Habilidades", link: "#skills" },
  { name: "Servicios", link: "#services" },
  { name: "Sobre mí", link: "#about" },
  { name: "Contacto", link: "#contact" },
];

/**
 * Enlaces sociales. Se filtran los que aún no tienen URL real: un icono que
 * lleva a `linkedin.com/in/tu-usuario` es peor que no mostrar el icono.
 */
type SocialLink = {
  id: string;
  Icon: typeof Github;
  url: string;
  name: string;
};

export const socialMedia: SocialLink[] = [
  { id: "github", Icon: Github, url: site.github, name: "GitHub" },
  ...(site.linkedin
    ? [{ id: "linkedin", Icon: Linkedin, url: site.linkedin, name: "LinkedIn" }]
    : []),
  {
    id: "email",
    Icon: Mail,
    url: `mailto:${site.email}?subject=${encodeURIComponent("Colaboración o proyecto")}`,
    name: "Email",
  },
];
