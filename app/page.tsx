import Projects from "@/sessions/projects";
import Hero from "@/sessions/hero";
import Skills from "@/sessions/skills";
import Services from "@/sessions/services";
import { About } from "@/sessions/about";
import Footer from "@/components/footer";

/**
 * La barra de navegación vive en `app/layout.tsx` para que también exista en
 * las rutas de expediente (/proyectos/[id]).
 */
export default function Home() {
  return (
    <>
      {/* overflow-x-clip, no overflow-hidden: el hidden convierte a main en
          scroll container y rompe el position:sticky de los expedientes. */}
      <main id="main" className="overflow-x-clip w-full">
        <Hero />
        <Projects />
        <Skills />
        <Services />
        <About />
      </main>
      <Footer />
    </>
  );
}
