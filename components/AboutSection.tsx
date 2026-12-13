import React from "react";
import { Link } from "react-router-dom";

const link = "underline decoration-gray-300 dark:decoration-gray-600 underline-offset-4 hover:decoration-emerald-500 transition-colors";

const AboutSection: React.FC = () => {
  return (
    <section className="max-w-none opacity-80 leading-7 space-y-4">
      <p>
        I wrote my first program at 9 and have been teaching myself ever since,
        one broken build at a time. Today I'm co-founder and CTO of{" "}
        <a href="https://krave.ng" target="_blank" rel="noopener noreferrer" className={link}>Krave</a>,
        a delivery platform that runs on one web app and four mobile apps, and I
        build web products at RkyConsults.
      </p>
      <p>
        I like building the tools I wish existed:{" "}
        <a href="https://github.com/abdielwilsn/skiff" target="_blank" rel="noopener noreferrer" className={link}>Skiff</a>,
        a deploy panel for my own servers, and{" "}
        <a href="https://github.com/abdielwilsn/pidgin-lang" target="_blank" rel="noopener noreferrer" className={link}>Pidgin-Lang</a>,
        a programming language you write in Nigerian Pidgin, because code fit
        talk the way we dey talk. See everything on my{" "}
        <Link to="/projects" className={link}>projects page</Link>.
      </p>
      <p>
        I also ran a coding academy in Uyo, where I trained 26+ students and
        mentored interns, and I still{" "}
        <Link to="/posts" className={link}>write</Link> and make videos about what I
        learn.
      </p>
      <p>
        Outside code, I listen to a lot of music and love anime. Naruto is the greatest
        anime ever, and Vinland Saga still lives in my head.
      </p>
    </section>
  );
};

export default AboutSection;
