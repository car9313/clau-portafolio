import Link from "next/link";

import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen items-center">
      <div className="section-container py-24">
        <p className="data-label">error 404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          No hay expediente con ese identificador.
        </h1>
        <p className="section-description">
          El proyecto puede haber cambiado de ruta. Los expedientes publicados
          son:
        </p>
        <ul className="mt-6 space-y-2">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                href={`/proyectos/${project.id}`}
                className="rounded-sm font-mono text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                /proyectos/{project.id} — {project.title}
              </Link>
            </li>
          ))}
        </ul>
        <Button className="mt-8" asChild>
          <Link href="/#projects">Volver a proyectos</Link>
        </Button>
      </div>
    </main>
  );
}
