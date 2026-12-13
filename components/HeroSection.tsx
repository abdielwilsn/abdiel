import React from "react";

interface HeroSectionProps {
  name: string;
  bioTitle: string;
}

const linkClass =
  "underline decoration-gray-300 dark:decoration-gray-600 underline-offset-4 hover:decoration-current transition-colors";

const HeroSection: React.FC<HeroSectionProps> = ({ name, bioTitle }) => {
  return (
    <section className="text-center md:text-left">
      <p className="mb-3 text-sm font-medium text-emerald-700 dark:text-emerald-400">How far! 👋</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-6">{name}</h1>
      <p className="text-xl md:text-2xl leading-relaxed opacity-80 font-light">
        {bioTitle}
      </p>
      <p className="mt-6 text-sm opacity-70 flex flex-wrap gap-x-2 justify-center md:justify-start">
        <a href="mailto:hi@abdielwilsn.me" className={linkClass}>
          Email
        </a>
        <span className="opacity-40">·</span>
        <a href="https://linkedin.com/in/abdielwilsn" target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn
        </a>
      </p>
    </section>
  );
};

export default HeroSection;
