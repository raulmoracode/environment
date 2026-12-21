import { ProjectCard } from "@/components/project-card";
import { ecosystemProjects } from "@/data/ecosystem";

const MAX_ACCORDION_PROJECTS = 5;

function App() {
  const isAccordion = ecosystemProjects.length <= MAX_ACCORDION_PROJECTS;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <h1 className="sr-only">The raulmoracode ecosystem</h1>
      <ul
        data-layout={isAccordion ? "accordion" : "grid"}
        className={
          isAccordion
            ? "flex min-h-screen flex-col gap-3 p-3 md:h-screen md:flex-row md:overflow-hidden"
            : "grid gap-3 p-3 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {ecosystemProjects.map((project) => (
          <li
            key={project.id}
            className={
              isAccordion
                ? "min-h-0 min-w-0 flex-1 basis-0 motion-safe:transition-[flex-grow,flex-basis] motion-safe:duration-300 motion-safe:ease-out [ul[data-layout=accordion]:has(article:hover)>li:not(:hover)&]:grow-0 [ul[data-layout=accordion]:has(article:hover)>li:not(:hover)&]:basis-16"
                : "min-w-0"
            }
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
