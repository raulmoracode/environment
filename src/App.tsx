import { ProjectCard } from "@/components/project-card";
import { ecosystemProjects } from "@/data/ecosystem";

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h1 className="sr-only">The raulmoracode ecosystem</h1>
        <ul className="grid gap-6 md:grid-cols-3">
          {ecosystemProjects.map((project, index) => (
            <li key={project.id}>
              <ProjectCard project={project} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

export default App;
