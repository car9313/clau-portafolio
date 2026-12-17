import SectionTitle from "../components/section-title";
import Timeline from "../components/ui/time-line";

export const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-container py-16 sm:py-24"
    >
      <SectionTitle
        id="about-title"
        eyebrow="04 — Trayectoria"
        titlePart1="Sobre"
        titlePart2="Mí"
        description="Ingeniera de software y desarrolladora web. Combino creatividad con metodologías ágiles, y solo publico aquí lo que puedo comprobar: cada hito enlaza a su expediente o a su repositorio."
      />

      <Timeline />
    </section>
  );
};
