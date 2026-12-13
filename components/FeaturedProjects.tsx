import React from "react";
import { Link } from "react-router-dom";
import { Project } from "../types";
import ProjectCard from "./ProjectCard";

const FeaturedProjects: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Featured projects</h2>
        <Link to="/projects" className="text-sm text-emerald-700 dark:text-emerald-400 hover:underline">
          All projects →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {featured.map((p) => (
          <ProjectCard key={p.id} project={p} large />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
