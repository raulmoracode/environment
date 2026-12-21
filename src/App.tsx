import { ProjectCard } from "@/components/project-card";
import { ecosystemProjects } from "@/data/ecosystem";

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <header className="border-b border-border pb-10">
          <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            raulmoracode
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            The raulmoracode ecosystem
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Three tools that support one OpenCode workflow: skills served over
            HTTPS, plugins for the desktop editor, and a command-line project
            generator.
          </p>
        </header>

        <section aria-labelledby="projects-heading" className="pt-10">
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>
          <ul className="space-y-4">
            {ecosystemProjects.map((project, index) => (
              <li key={project.id}>
                <ProjectCard project={project} index={index} />
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>Built with React, Vite and Tailwind CSS.</p>
        </footer>
      </div>
    </main>
  );
}

export default App;
