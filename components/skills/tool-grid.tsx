interface Tool {
  name: string;
  icon: React.ReactNode;
}

/**
 * Rejilla de herramientas. Igual que SkillCard: fuera el tilt 3D por hover;
 * la firma del bloque es la tipografía mono, no el movimiento.
 */
export function ToolGrid({ tools }: { tools: Tool[] }) {
  return (
    <div className="rounded-lg border border-border bg-card/50 p-6">
      <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
        Herramientas y tecnologías del día a día
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Stack de desarrollo y productividad
      </p>
      <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {tools.map((tool) => (
          <li
            key={tool.name}
            className="group flex flex-col items-center justify-center gap-2 rounded-md border border-border bg-secondary/40 p-4 transition-colors duration-200 hover:border-primary/40 [&_svg]:size-5"
          >
            <span className="text-muted-foreground transition-colors group-hover:text-primary">
              {tool.icon}
            </span>
            <span className="text-center font-mono text-xs text-muted-foreground group-hover:text-foreground">
              {tool.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
