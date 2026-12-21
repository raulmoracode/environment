import { ProjectCard } from "@/components/project-card";
import { ecosystemProjects } from "@/data/ecosystem";

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <h1 className="sr-only">The raulmoracode ecosystem</h1>
      <ul className="flex min-h-screen flex-col gap-3 p-3 md:h-screen md:flex-row md:overflow-hidden">
        {ecosystemProjects.map((project, index) => (
          <li
            key={project.id}
            className="min-h-0 min-w-0 flex-1 basis-0 motion-safe:transition-[flex-grow,flex-basis] motion-safe:duration-300 motion-safe:ease-out [ul:has(article:hover)>li:not(:hover)&]:grow-0 [ul:has(article:hover)>li:not(:hover)&]:basis-16"
          >
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
