import React from "react";
import { SkillCard } from "./skill-card";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategoryProps {
  title: string;
  description: string;
  skills: Skill[];
  icon: React.ReactNode;
}

export function SkillCategory({
  title,
  description,
  skills,
  icon,
}: SkillCategoryProps) {
  return (
    <div className="rounded-lg border border-border bg-card/50 p-6">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
          {icon}
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="font-mono text-xs text-muted-foreground">{description}</p>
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
