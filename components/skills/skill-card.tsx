interface SkillCardProps {
  name: string;
  icon: React.ReactNode;
}

/**
 * Fila de tecnología. Se retiró el tilt 3D por hover (remanente de plantilla):
 * con 16 tarjetas moviéndose al paso del cursor, el presupuesto de movimiento
 * del sitio se gastaba en decoración. El hover solo responde: fondo y borde.
 */
export function SkillCard({ name, icon }: SkillCardProps) {
  return (
    <div className="group flex items-center gap-3 rounded-md border border-transparent bg-card p-3 transition-colors duration-200 hover:border-border hover:bg-secondary/60">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary [&_svg]:size-5">
        {icon}
      </div>
      <span className="text-sm font-medium text-foreground">{name}</span>
    </div>
  );
}
