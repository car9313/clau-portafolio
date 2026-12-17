import {
  Atom,
  Binary,
  Box,
  Boxes,
  Braces,
  Cloud,
  CloudCog,
  Container,
  Cpu,
  Database,
  Figma,
  FileCode,
  FileJson,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Server,
  Smartphone,
  SquareCode,
  Terminal,
  Triangle,
  Workflow,
} from "lucide-react";
import { SkillCategory } from "../components/skills/skill-category";
import { ToolGrid } from "../components/skills/tool-grid";
import SectionTitle from "../components/section-title";
import { Reveal } from "@/components/ui/reveal";

const frontendSkills = [
  { name: "React", icon: <Atom /> },
  { name: "Next.js", icon: <Layers /> },
  { name: "Vue.js", icon: <Triangle /> },
  { name: "HTML5 / CSS3", icon: <FileCode /> },
  { name: "JavaScript / TypeScript", icon: <Braces /> },
  { name: "Tailwind CSS", icon: <Palette /> },
];

const backendSkills = [
  { name: "Node.js", icon: <Server /> },
  { name: "Python", icon: <Binary /> },
  { name: "REST APIs", icon: <Cloud /> },
  { name: "GraphQL", icon: <Workflow /> },
];

const databaseSkills = [
  { name: "PostgreSQL", icon: <Database /> },
  { name: "MongoDB", icon: <FileJson /> },
  { name: "Redis", icon: <Cpu /> },
];

const tools = [
  { name: "Git", icon: <GitBranch /> },
  { name: "Docker", icon: <Container /> },
  { name: "VS Code", icon: <SquareCode /> },
  { name: "Figma", icon: <Figma /> },
  { name: "Terminal", icon: <Terminal /> },
  { name: "npm", icon: <Box /> },
  { name: "Vercel", icon: <Globe /> },
  { name: "AWS", icon: <CloudCog /> },
  { name: "Webpack", icon: <Boxes /> },
  { name: "Mobile", icon: <Smartphone /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-container py-16 sm:py-24"
    >
      <SectionTitle
        id="skills-title"
        eyebrow="02 — Habilidades"
        titlePart1="Habilidades"
        titlePart2="Técnicas"
        description="Tecnologías y herramientas con las que están construidos los expedientes publicados."
      />

      <div className="mb-8 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Reveal delay={0} y={16} blur={2}>
          <SkillCategory
            index={1}
            title="Frontend"
            description="Interfaces de usuario modernas"
            icon={<Globe className="size-5" />}
            skills={frontendSkills}
          />
        </Reveal>
        <Reveal delay={70} y={16} blur={2}>
          <SkillCategory
            index={2}
            title="Backend"
            description="APIs y servicios robustos"
            icon={<Server className="size-5" />}
            skills={backendSkills}
          />
        </Reveal>
        <Reveal delay={140} y={16} blur={2}>
          <SkillCategory
            index={3}
            title="Bases de Datos"
            description="Gestión eficiente de datos"
            icon={<Database className="size-5" />}
            skills={databaseSkills}
          />
        </Reveal>
      </div>

      <Reveal delay={60} y={14}>
        <ToolGrid tools={tools} />
      </Reveal>
    </section>
  );
}
