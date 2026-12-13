import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  image?: string;
  emoji?: string;
  className?: string;
}

// Inline "logo + name" chip
const Badge: React.FC<BadgeProps> = ({ children, href, icon, image, emoji, className = "" }) => {
  const content = (
    <span
      className={`inline-flex items-center gap-1.5 px-1.5 py-px rounded text-[0.95em] leading-snug align-middle transition-colors
        bg-gray-100/80 dark:bg-gray-800/70 hover:bg-gray-200/80 dark:hover:bg-gray-700/70
        text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white
        ${className}`}
    >
      {image && (
        <span
          aria-hidden="true"
          className="inline-block w-[1.05em] h-[1.05em] rounded-sm bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url("${image}")` }}
        />
      )}
      {!image && emoji && (
        <span aria-hidden="true" className="text-[0.95em] leading-none">
          {emoji}
        </span>
      )}
      {!image && !emoji && icon && <span className="opacity-70">{icon}</span>}
      {children}
    </span>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    content
  );
};

export default Badge;
