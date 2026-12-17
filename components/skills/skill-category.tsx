import React from "react";
import { SkillCard } from "./skill-card";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategoryProps {
  /** Posición de la categoría (1-based): se pinta como folio 01, 02… */
  index?: number;
  title: string;
  description: string;
  skills: Skill[];
  icon: React.ReactNode;
}

export function SkillCategory({
  index,
  title,
  description,
  skills,
  icon,
}: SkillCategoryProps) {
  return (
    <div className="rounded-lg border border-border bg-card/50 p-6">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl leading-none tracking-tight text-foreground">
              {title}
            </h3>
            {index !== undefined && (
              <span
                aria-hidden="true"
                className="font-mono text-[10.5px] tracking-[0.14em] text-muted-foreground tabular-nums"
              >
                {String(index).padStart(2, "0")}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2">
        {skills.map((skill) => (
          <li key={skill.name}>
            <SkillCard {...skill} />
          </li>
        ))}
      </ul>
    </div>
  );
}
