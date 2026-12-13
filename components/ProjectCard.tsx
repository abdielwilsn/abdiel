import React from "react";
import { Project } from "../types";

const ProjectCard: React.FC<{ project: Project; large?: boolean }> = ({ project, large }) => {
  const liveIsGithub = project.github && project.link.startsWith(project.github);
  return (
    <div
      className={`flex flex-col rounded-xl bg-white dark:bg-[#050505] border border-gray-200 dark:border-gray-800 hover:border-emerald-500/60 transition-colors ${
        large ? "p-6" : "p-5"
      }`}
    >
      <h3 className={`font-semibold ${large ? "text-lg" : ""}`}>{project.name}</h3>
      <p className="mt-2 text-sm opacity-70 leading-relaxed flex-grow">{project.description}</p>
      {project.tags && project.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}
      <div className="mt-4 flex gap-4 text-sm">
        {!liveIsGithub && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            {project.github ? "Website →" : "Visit →"}
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium opacity-70 hover:opacity-100 hover:underline"
          >
            GitHub →
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
