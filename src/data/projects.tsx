import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiFirebase,
  SiOpenai,
  SiPython,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <SiOpenai />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
  imageFit?: "contain" | "cover";
  imageBg?: string;
};

const projects: Project[] = [
  {
    id: "solace-ai",
    category: "AI Platform",
    title: "Solace AI",
    src: "/solace-logo.png",
    imageFit: "contain",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [PROJECT_SKILLS.openai, PROJECT_SKILLS.firebase],
    },
    live: "",
    github: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Your AI Companion for Mental Wellness
          </TypographyP>
          <TypographyP className="font-mono ">
            Solace AI is an advanced AI platform designed to provide mental health
            support and guidance. Using cutting-edge language models, it offers
            personalized conversations, mood tracking, and therapeutic exercises.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">
              Empathetic AI conversations powered by advanced LLMs.
            </li>
            <li className="font-mono">
              Mood tracking and emotional insights dashboard.
            </li>
            <li className="font-mono">
              Guided breathing exercises and mindfulness prompts.
            </li>
            <li className="font-mono">
              Secure and private - your data stays yours.
            </li>
          </ul>
          <p className="font-mono mb-2 mt-8 text-center text-yellow-500">
            🚧 Coming Soon 🚧
          </p>
        </div>
      );
    },
  },
  {
    id: "bioguard",
    category: "Healthcare",
    title: "BioGuard",
    src: "/bioguard.png",
    imageFit: "contain",
    imageBg: "black",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.firebase],
    },
    live: "https://guard-bio.vercel.app",
    github: "https://github.com/ishaanboi",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Medical Imaging & Storage Platform
          </TypographyP>
          <TypographyP className="font-mono ">
            BioGuard is a comprehensive healthcare platform designed for secure
            medical imaging storage, management, and analysis. It provides a
            seamless experience for healthcare professionals to store, organize,
            and access patient imaging data with top-tier security.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">
              <strong>Secure Storage:</strong> HIPAA-compliant cloud storage for medical images.
            </li>
            <li className="font-mono">
              <strong>Easy Organization:</strong> Tag, categorize, and search through imaging data.
            </li>
            <li className="font-mono">
              <strong>Fast Access:</strong> Quick retrieval of patient imaging history.
            </li>
            <li className="font-mono">
              <strong>Modern UI:</strong> Clean, intuitive interface for healthcare professionals.
            </li>
          </ul>
        </div>
      );
    },
  },
];

export default projects;
