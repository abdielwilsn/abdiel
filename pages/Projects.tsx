import React from "react";
import { useData } from "../App";
import ProjectCard from "../components/ProjectCard";

const Projects: React.FC = () => {
  const { projects } = useData();
  const sorted = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-bold mb-2">Projects</h1>
        <p className="opacity-60 dark:opacity-70">
          Products, tools and libraries I have built, from production platforms to open-source experiments.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sorted.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <section className="pt-4 text-center">
        <a
          href="https://github.com/abdielwilsn"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm opacity-60 hover:opacity-100 underline underline-offset-4 transition-opacity"
        >
          More on GitHub →
        </a>
      </section>
    </div>
  );
};

export default Projects;
