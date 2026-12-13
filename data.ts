import {
  Project,
  Talk,
  MediaItem,
  HomeData,
  Photo,
  ToolSection,
} from "./types";

export const INITIAL_HOME_DATA: HomeData = {
  name: "Abdiel Wilson",
  bioTitle:
    "Full-stack engineer building fintech and delivery products with Laravel, Vue and React Native. Co-founder & CTO of Krave.",
  // "Working at" row is hidden while this list is empty
  affiliations: [
    // { id: "1", label: "RkyConsults", href: "https://rkyconsults.com", emoji: "🎓" },
  ],
  coreTeam: [
    { id: "1", label: "Krave", href: "https://krave.ng", image: "https://www.google.com/s2/favicons?domain=krave.ng&sz=64" },
  ],
  creatorOf: [
    { id: "1", label: "Skiff", href: "https://github.com/abdielwilsn/skiff", image: "/logos/skiff.svg" },
    { id: "2", label: "Pidgin-Lang", href: "https://github.com/abdielwilsn/pidgin-lang/blob/main/DOCUMENTATION.md", emoji: "🇳🇬" },
    { id: "3", label: "laravel-stubber", href: "https://packagist.org/packages/wilsn/laravel-stubber", image: "https://cdn.simpleicons.org/laravel" },
    { id: "4", label: "Huddle Notes", href: "https://github.com/abdielwilsn/huddle-notes", image: "/logos/huddle-notes.png" },
  ],
  volunteering: [
    { id: "1", label: "PHP Connect", href: "https://connect.phptalks.org", image: "https://cdn.simpleicons.org/php" },
  ],
  createdProjects: [
    {
      id: "1",
      label: "laravel-stubber",
      href: "https://packagist.org/packages/wilsn/laravel-stubber",
    },
    {id: "2", label: "Pidgin-Lang", href: "https://github.com/abdielwilsn/pidgin-lang/blob/main/DOCUMENTATION.md"}
    // { id: "2", label: "Slidev", href: "https://sli.dev" },
    // { id: "3", label: "VueUse", href: "https://vueuse.org" },
    // { id: "4", label: "UnoCSS", href: "https://unocss.dev" },
    // { id: "5", label: "Elk", href: "https://elk.zone" },
  ],
  experiences: [
    {
      id: "12",
      role: "Co-founder & CTO",
      company: "Krave",
      href: "https://krave.ng",
      location: "Lagos, Nigeria",
      period: "April 2026 – Present",
      description:
        "Architected and built Krave, a multi-vendor ordering and delivery platform: a Laravel and Vue.js web app plus four React Native apps for customers, vendors, packers and riders. Scaled to 3,000+ orders a month and lead a team of two engineers and a QA tester.",
    },
    {
      id: "9",
      role: "LMS Administrator & Web Developer",
      company: "RkyConsults",
      href: "https://rkyconsults.com",
      location: "Nigeria",
      period: "January 2026 – Present",
      description:
        "Migrated the company website from WordPress to Laravel and Vue.js (Lighthouse performance 50 → 98), built an internal uptime-monitoring tool, and administer the LMS used by 10,000+ students.",
    },
    {
      id: "11",
      role: "Backend Developer",
      company: "Brilence",
      href: "#",
      location: "Remote (Contract)",
      period: "November 2025 – January 2026",
      description:
        "Developed the Laravel API for a multi-tenant school management SaaS on PostgreSQL, with Firebase push notifications, React/TypeScript frontend components and a GitHub Actions deployment pipeline.",
    },
    {
      id: "10",
      role: "Backend Developer",
      company: "Confidential fintech client",
      href: "#",
      location: "Remote (Contract)",
      period: "November 2025 – January 2026",
      description:
        "Built the Laravel backend for a cash-flow platform that links business bank accounts through Mono open banking, syncs transactions and produces cash-flow reports for auditors.",
    },
    {
      id: "8",
      role: "Backend Developer",
      company: "Quicknotify Safe Technologies (formerly HiTechSecurity)",
      href: "#",
      location: "Uyo, Nigeria (Freelance Contract)",
      period: "May 2025 – June 2026",
      description:
        "Built a Node.js WebSocket server for real-time communication between mobile apps and IoT security devices, and a Laravel alert system with remote device control. Cut critical alert latency from 5 s to 0.5 s.",
    },
    {
      id: "7",
      role: "Junior Full-Stack Developer",
      company: "Medinfocard (iCardServices)",
      href: "https://medinfocard.org/",
      location: "Uyo, Nigeria (Part-time)",
      period: "February 2025 – May 2025",
      description:
        "Developed a patient information management system using Vue.js and Laravel. Introduced unit and feature tests to legacy codebase and refactored components to align with SOLID principles.",
    },
    {
      id: "6",
      role: "Full-stack Developer",
      company: "Nosufer",
      href: "https://nosufer.com/",
      location: "Uyo, Nigeria (Freelance)",
      period: "September 2024 – August 2025",
      description:
        "Developed backend architecture for four applications using Laravel and built frontend interfaces for two applications using Vue.js. Managed VPS deployment and server configuration.",
    },
    {
      id: "5",
      role: "Web Developer Intern",
      company: "AnHourWithAManager",
      href: "https://www.anhourwithamanager.com/",
      location: "Lagos, Nigeria",
      period: "October 2024 – December 2024",
      description:
        "Built and integrated new features into a podcast website using PHP, HTML, and Bootstrap. Designed and deployed a no-code landing page for user registration.",
    },
    {
      id: "4",
      role: "Backend Intern",
      company: "HNG Internship",
      href: "#",
      location: "Remote",
      period: "July 2024 – August 2024",
      description:
        "Collaborated in Agile teams to deliver two MVPs. Designed and implemented backend features and RESTful APIs using Laravel with PostgreSQL. Gained experience in system design, CI/CD pipelines, and unit testing.",
    },
    {
      id: "3",
      role: "Academy Lead",
      company: "Softsuite.ng",
      href: "https://softsuite.ng/",
      location: "Uyo, Nigeria",
      period: "January 2025 – January 2026",
      description:
        "Oversee day-to-day operations of the tech academy. Manage and coordinate a team of tutors. Collaborate with marketing teams to develop promotional strategies and increase enrollment.",
    },
    {
      id: "2",
      role: "Web Developer",
      company: "Softsuite.ng",
      href: "https://softsuite.ng/",
      location: "Uyo, Nigeria (Zero-Hours)",
      period: "July 2022 – December 2024",
      description:
        "Contributed to client-facing web applications. Trained 26+ students in HTML, CSS, and JavaScript. Mentored 6 interns in Vue.js and Laravel development through real projects and code reviews.",
    },
    {
      id: "1",
      role: "Freelance Developer",
      company: "Self-Employed",
      location: "Remote",
      period: "2016 – Present",
      description:
        "Worked on various freelance web development projects, building websites and web applications for clients across different industries.",
    },
    {
      id: "0",
      role: "Learning & Development",
      company: "Self-Study",
      location: "Nigeria",
      period: "2012 – Present",
      description:
        "Self-taught programming journey, learning web development fundamentals including HTML, CSS, JavaScript, and exploring various programming languages and frameworks.",
    },
  ],

  certifications: [
    // Engineering
    {
      id: "1",
      name: "Responsive Web Design",
      issuer: "FreeCodeCamp",
      date: "Issued 2022",
      description: "Designed and built responsive web projects.",
      credentialLink: "https://www.freecodecamp.org/certification/wilsonabdiel/responsive-web-design",
      stack: "engineering",
    },
    {
      id: "2",
      name: "Introduction to Computer Science",
      issuer: "HarvardX",
      date: "Issued 2022",
      description: "Foundational computer science principles and programming.",
      credentialLink: "https://certificates.cs50.io/6f25f207-48b3-4a06-844c-91eb20e30053.pdf?size=letter",
      stack: "engineering",
    },
    {
      id: "3",
      name: "HNG Finalist Certificate",
      issuer: "HNG Internship",
      date: "Issued 2024",
      description: "Completed intensive software engineering internship program.",
      credentialLink: "https://certgo.app/c-230b1235",
      stack: "engineering",
    },
    {
      id: "4",
      name: "HNG Certificate of Proficiency in Backend Development",
      issuer: "HNG Internship",
      date: "Issued 2024",
      description: "Demonstrated proficiency in backend development with Laravel and PostgreSQL.",
      credentialLink: "https://certgo.app/c-1c98a45e",
      stack: "engineering",
    },
  ],
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "krave",
    name: "Krave",
    description: "Multi-vendor ordering and delivery platform: a Laravel and Vue.js web app plus four React Native apps for customers, vendors, packers and riders. Processing 3,000+ orders a month.",
    link: "https://krave.ng",
    tags: ["Laravel", "Vue.js", "React Native", "PostgreSQL", "Redis"],
    featured: true,
  },
  {
    id: "skiff",
    name: "Skiff",
    description: "Free, self-hosted push-to-deploy panel for Laravel and JavaScript apps: a single ~13 MB Go binary with git-push deploys, atomic releases, one-click rollback and automatic Nginx and Let's Encrypt setup.",
    link: "https://skiff-website-blush.vercel.app/",
    github: "https://github.com/abdielwilsn/skiff",
    tags: ["Go", "Nginx", "systemd", "Bash"],
    featured: true,
  },
  {
    id: "pidgin-lang",
    name: "Pidgin-Lang",
    description: "A programming language with Nigerian Pidgin syntax: lexer, parser, compiler and bytecode virtual machine with NaN-boxing and direct-threaded dispatch, plus a REPL and an embeddable Go API.",
    link: "https://github.com/abdielwilsn/pidgin-lang/blob/main/DOCUMENTATION.md",
    github: "https://github.com/abdielwilsn/pidgin-lang",
    tags: ["Go", "Compilers", "Virtual machines"],
    featured: true,
  },
  {
    id: "huddle-notes",
    name: "Huddle Notes",
    description: "Self-hosted tl;dv alternative: a Chrome extension that records meetings without a bot, transcribes live with Whisper and generates AI summaries, keeping all data on your device.",
    link: "https://github.com/abdielwilsn/huddle-notes",
    github: "https://github.com/abdielwilsn/huddle-notes",
    tags: ["JavaScript", "Chrome Extension", "Whisper", "IndexedDB"],
  },
  {
    id: "laravel-stubber",
    name: "Laravel Stubber",
    description: "Extends Artisan make commands to generate services, actions and Vue components from customisable stubs. Published on Packagist.",
    link: "https://packagist.org/packages/wilsn/laravel-stubber",
    github: "https://github.com/abdielwilsn/laravel-stubber",
    tags: ["PHP", "Laravel"],
  },
  {
    id: "mvc-framework",
    name: "PHP MVC Framework",
    description: "A lightweight PHP MVC framework built from scratch: routing, controllers, models, views and PDO-based database handling.",
    link: "https://github.com/abdielwilsn/mvc-framework/blob/main/Readme.md",
    github: "https://github.com/abdielwilsn/mvc-framework",
    tags: ["PHP"],
  },
  {
    id: "mini-orm",
    name: "Mini ORM",
    description: "A tiny Eloquent-style ORM in pure PHP that shows how Laravel's ORM works under the hood.",
    link: "https://github.com/abdielwilsn/Mini-ORM/blob/main/README.md",
    github: "https://github.com/abdielwilsn/Mini-ORM",
    tags: ["PHP"],
  },
];

export const INITIAL_TALKS: Talk[] = [
  {
    id: "1",
    title: "Data Made Simple: Notion Database for Non-Techies",
    event: "Notion Uniuyo workshops 2025",
    date: "April 8th, 2025",
    link: "#",
    location: "Google Meet",
  },
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: "1",
    title: "Exploring the future of Vue with Abdiel Wilson",
    link: "#",
    type: "podcast",
  },
];

export const INITIAL_PHOTOS: Photo[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800",
    caption: "Tokyo Streets",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1590254350314-e6962f27521a?auto=format&fit=crop&q=80&w=800",
    caption: "Osaka After Rain",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800",
    caption: "Workspace V2",
  },
];

export const INITIAL_USE_SECTIONS: ToolSection[] = [
  {
    id: "1",
    title: "Environment",
    items: [
      "Editor: VS Code",
      "Theme: Vitesse",
      "Font: Iosevka Abdiel",
      "Terminal: Warp",
    ],
  },
  {
    id: "2",
    title: "Hardware",
    items: [
      'MacBook Pro 14" M3 Max',
      "HHKB Professional HYBRID Type-S",
      "Logitech MX Master 3S",
    ],
  },
];
