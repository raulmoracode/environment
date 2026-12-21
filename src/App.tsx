import { ProjectCard } from "@/components/project-card";
import { ecosystemProjects } from "@/data/ecosystem";

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <h1 className="sr-only">The raulmoracode ecosystem</h1>
      <ul className="grid min-h-screen grid-cols-1 gap-3 p-3 md:grid-cols-3">
        {ecosystemProjects.map((project, index) => (
          <li key={project.id} className="min-h-0">
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
