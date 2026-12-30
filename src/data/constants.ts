// Skills for the 3D Keyboard / Tech Stack section
export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  PYTHON = "python",
  CPP = "cpp",
  DOCKER = "docker",
  VERCEL = "vercel",
  FIREBASE = "firebase",
  POSTGRES = "postgres",
  REDIS = "redis",
  AZURE_DEVOPS = "azuredevops",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "The language of the web, making sites interactive! 🚀",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript with superpowers - type-safe and reliable! 💪",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML",
    shortDescription: "The backbone of every webpage! 🦴",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS",
    shortDescription: "Making the web beautiful, one style at a time! 🎨",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription: "Building UIs with components - the modern way! ⚛️",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 6,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "React on steroids - SSR, SSG, and more! 🏎️",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 7,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Utility-first CSS for rapid UI development! 🌪️",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.NODEJS]: {
    id: 8,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "JavaScript on the server - full stack power! 💚",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 9,
    name: "express",
    label: "Express.js",
    shortDescription: "Fast, unopinionated web framework for Node! 🚂",
    color: "#fff",
    icon: "/assets/icons/express.svg",
  },
  [SkillNames.MONGODB]: {
    id: 10,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "NoSQL database for flexible data storage! 🍃",
    color: "#47A248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.GIT]: {
    id: 11,
    name: "git",
    label: "Git",
    shortDescription: "Version control that keeps your code safe! 🔄",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 12,
    name: "github",
    label: "GitHub",
    shortDescription: "Where code lives and collaboration happens! 🐙",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.PYTHON]: {
    id: 13,
    name: "python",
    label: "Python",
    shortDescription: "Versatile language for scripting and beyond! 🐍",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.CPP]: {
    id: 14,
    name: "cpp",
    label: "C++",
    shortDescription: "High-performance systems programming! ⚡",
    color: "#00599C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 15,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerization for consistent deployments! 🐳",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 16,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Deploy and scale with ease! 🚀",
    color: "#000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
  [SkillNames.FIREBASE]: {
    id: 17,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Backend as a service - auth, db, hosting! 🔥",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 18,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "The relational workhorse, tuned schemas and all! 🐘",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.REDIS]: {
    id: 19,
    name: "redis",
    label: "Redis",
    shortDescription: "In-memory storage with sub-millisecond lookups! ⚡",
    color: "#dc382d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  [SkillNames.AZURE_DEVOPS]: {
    id: 20,
    name: "azuredevops",
    label: "Azure DevOps",
    shortDescription: "CI/CD pipelines that build, test and ship! 🔁",
    color: "#0078d7",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Jun 2026",
    endDate: "Aug 2026",
    title: "Backend Developer Intern",
    company: "Deloitte",
    description: [
      "Developed Node.js/Express microservices powering end-to-end customer onboarding (account creation, KYC and document verification, and approval workflows), integrating React frontends with an internal ERP via REST APIs.",
      "Moved session and JWT blacklist storage to Redis, enabling stateless horizontal scaling and sub-millisecond token revocation checks.",
      "Built Azure DevOps CI/CD pipelines automating build, test, and deployment for onboarding microservices.",
      "Optimized PostgreSQL schemas and queries for onboarding data, with schema-based input validation and structured logging across services.",
    ],
    skills: [
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.REACT,
      SkillNames.REDIS,
      SkillNames.POSTGRES,
      SkillNames.AZURE_DEVOPS,
    ],
  },
  {
    id: 2,
    startDate: "Jun 2025",
    endDate: "Jul 2025",
    title: "Full-Stack Intern",
    company: "Clear Trail Technologies",
    description: [
      "Architected a MERN freelance marketplace end to end, implementing JWT authentication middleware, role-based access control (client/freelancer/admin), and resource-ownership guards to scope project and bid access by user.",
      "Designed RESTful Express APIs using a layered controller–service architecture, with per-user rate limiting and centralized error handling for project posting, bidding, and milestone workflows.",
      "Modeled MongoDB schemas with compound indexes for high-traffic query paths; established a feature-branch Git workflow with pull-request code reviews.",
    ],
    skills: [
      SkillNames.MONGODB,
      SkillNames.EXPRESS,
      SkillNames.REACT,
      SkillNames.NODEJS,
      SkillNames.GIT,
    ],
  },
];

export const EDUCATION = {
  institution: "Manipal University Jaipur",
  degree: "B.Tech in Computer and Communication Engineering",
  startDate: "2023",
  endDate: "2027",
};

export const ACHIEVEMENTS: string[] = [
  "Finalist (Top 10 of 1,500 teams): Deloitte HackSplosion Nationwide Hackathon",
  "Two-time hackathon winner: HackX (Best Project) and Randomize Fest 2.0",
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode activated! Your eyes might need sunglasses.",
    "Switching to the bright side... hope your eyes are ready!",
    "Light mode on! The future is bright.",
  ],
  dark: [
    "Welcome back to the dark side!",
    "Dark mode activated - easy on the eyes.",
    "Embracing the darkness... stylishly.",
  ],
};
