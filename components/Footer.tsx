import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-24 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 opacity-60 text-sm">
      <p>© 2019–present Abdiel Wilson</p>
      <div className="flex gap-5">
        <a href="https://github.com/abdielwilsn" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          GitHub
        </a>
        <a href="https://linkedin.com/in/abdielwilsn" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          LinkedIn
        </a>
        <a href="https://x.com/abdielwilsn" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          X
        </a>
        <a href="mailto:hi@abdielwilsn.me" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          Email
        </a>
      </div>
    </footer>
  );
};

export default Footer;
