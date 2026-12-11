import {
  Code2,
  Server,
  Database,
  FileCode,
  Palette,
  Globe,
  Cpu,
  Layers,
  GitBranch,
  Container,
  Figma,
  Box,
  Terminal,
  Braces,
  FileJson,
  Workflow,
  Cloud,
  Smartphone,
} from "lucide-react";
import { SkillCategory } from "../components/skills/skill-category";
import { ToolGrid } from "../components/skills/tool-grid";
import SectionTitle from "../components/section-title";

const frontendSkills = [
  { name: "React", icon: <Code2 /> },
  { name: "Next.js", icon: <Layers /> },
  { name: "Vue.js", icon: <Layers /> },
  { name: "HTML5 / CSS3", icon: <FileCode /> },
  { name: "JavaScript / TypeScript", icon: <Braces /> },
  { name: "Tailwind CSS", icon: <Palette /> },
];

const backendSkills = [
  { name: "Node.js", icon: <Server /> },
  { name: "Python", icon: <Terminal /> },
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
  { name: "VS Code", icon: <Code2 /> },
  { name: "Figma", icon: <Figma /> },
  { name: "Terminal", icon: <Terminal /> },
  { name: "npm", icon: <Box /> },
  { name: "Vercel", icon: <Globe /> },
  { name: "AWS", icon: <Cloud /> },
  { name: "Webpack", icon: <Workflow /> },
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
        titlePart1="Habilidades"
        titlePart2="Técnicas"
        description="Tecnologías y herramientas con las que están construidos los expedientes publicados."
      />

      <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SkillCategory
          title="Frontend"
          description="Interfaces de usuario modernas"
          icon={<Globe className="size-5" />}
          skills={frontendSkills}
        />
        <SkillCategory
          title="Backend"
          description="APIs y servicios robustos"
          icon={<Server className="size-5" />}
          skills={backendSkills}
        />
        <SkillCategory
          title="Bases de Datos"
          description="Gestión eficiente de datos"
          icon={<Database className="size-5" />}
          skills={databaseSkills}
        />
      </div>

      <ToolGrid tools={tools} />
    </section>
  );
}
