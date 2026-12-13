import React from "react";

const Now: React.FC = () => {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-bold mb-2">Now</h1>
        <p className="opacity-50 italic">What I'm focused on at the moment.</p>
      </header>

      <article className="prose dark:prose-invert max-w-none space-y-8 leading-7 opacity-90">
        <section>
          <h2 className="text-xl font-semibold mb-3 border-b border-gray-100 dark:border-gray-800 pb-2">Location</h2>
          <p>Based in Nigeria 🇳🇬, open to roles in Lagos and remote.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 border-b border-gray-100 dark:border-gray-800 pb-2">Main focus</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Running engineering at <strong>Krave</strong>, a multi-vendor ordering and delivery platform.</li>
            <li>Web development and LMS administration at <strong>RkyConsults</strong>.</li>
            <li>Building <strong>Skiff</strong>, a self-hosted push-to-deploy panel written in Go.</li>
            <li>Looking for my next software engineering role, ideally in fintech.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 border-b border-gray-100 dark:border-gray-800 pb-2">Learning</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Data structures and algorithms, shared as a daily series on X.</li>
            <li>Security and building applications that hold up in production.</li>
          </ul>
        </section>
      </article>

      <p className="text-xs opacity-30 pt-8">Last updated: December 2026</p>
    </div>
  );
};

export default Now;
