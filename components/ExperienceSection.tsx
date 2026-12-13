import React, { useState } from "react";

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  href?: string;
  description?: string;
}

interface ExperienceSectionProps {
  experiences: Experience[];
  initialCount?: number;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experiences,
  initialCount = 5,
}) => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? experiences : experiences.slice(0, initialCount);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
      <ol className="relative border-l border-gray-200 dark:border-gray-800 ml-1.5 space-y-8">
        {visible.map((exp, i) => (
          <li key={exp.id} className="pl-6 relative">
            <span
              className={`absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full ring-4 ring-white dark:ring-[#050505] ${
                i === 0 ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-600"
              }`}
            />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="font-semibold">
                {exp.role}
                <span className="font-normal opacity-60"> · </span>
                {exp.href && exp.href !== "#" ? (
                  <a
                    href={exp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-normal text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    {exp.company}
                  </a>
                ) : (
                  <span className="font-normal opacity-80">{exp.company}</span>
                )}
              </h3>
              <span className="text-xs opacity-50 whitespace-nowrap">{exp.period}</span>
            </div>
            {exp.description && (
              <p className="mt-2 text-sm opacity-70 leading-relaxed">{exp.description}</p>
            )}
          </li>
        ))}
      </ol>
      {experiences.length > initialCount && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          {showAll ? "Show less" : `Show all ${experiences.length} roles`}
        </button>
      )}
    </section>
  );
};

export default ExperienceSection;
