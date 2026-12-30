import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiExpo,
  SiExpress,
  SiFfmpeg,
  SiFirebase,
  SiGooglegemini,
  SiNodedotjs,
  SiSpotify,
  SiTypescript,
} from "react-icons/si";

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
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  reactNative: {
    title: "React Native",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <SiExpo />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <SiNodedotjs />,
  },
  express: {
    title: "Express.js",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  ffmpeg: {
    title: "FFmpeg",
    bg: "black",
    fg: "white",
    icon: <SiFfmpeg />,
  },
  spotify: {
    title: "Spotify API",
    bg: "black",
    fg: "white",
    icon: <SiSpotify />,
  },
  gemini: {
    title: "Google Gemini",
    bg: "black",
    fg: "white",
    icon: <SiGooglegemini />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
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
    id: "bioguard",
    category: "Healthcare",
    title: "BioGuard AI",
    src: "/bioguard.png",
    imageFit: "contain",
    imageBg: "black",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
      ],
      backend: [
        PROJECT_SKILLS.firebase,
        PROJECT_SKILLS.gemini,
      ],
    },
    live: "https://guard-bio.vercel.app",
    github: "https://github.com/ishaanboi",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Intelligent Health Management Platform
          </TypographyP>
          <TypographyP className="font-mono ">
            BioGuard AI turns lab reports and prescriptions into structured, readable summaries, and lets patients share their medical records with doctors securely.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">
              <strong>Document Analysis:</strong> A Gemini-powered pipeline parses lab reports and prescriptions (PDF/images) into structured JSON summaries, risk levels, and flagged anomalies, enabling automatic document categorization.
            </li>
            <li className="font-mono">
              <strong>Reliable AI:</strong> A multi-model fallback chain across Gemini model tiers, with ID tokens verified server-side using the Firebase Admin SDK and per-user daily quotas enforced through Firestore usage logs.
            </li>
            <li className="font-mono">
              <strong>Time-limited Sharing:</strong> Medical files are bundled into ZIP archives behind auto-expiring 24-hour links, giving doctors access without persistent public URLs.
            </li>
            <li className="font-mono">
              <strong>Secured Data:</strong> Owner-scoped Firebase Storage rules, sliding-window rate limiting on the AI chat assistant, and an origin-validated proxy for storage downloads.
            </li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "ryng",
    category: "Mobile App",
    title: "Ryng",
    src: "/ryng-logo.png",
    imageFit: "contain",
    imageBg: "black",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.reactNative,
        PROJECT_SKILLS.expo,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.spotify,
        PROJECT_SKILLS.ffmpeg,
      ],
    },
    live: "",
    github: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Song-to-Ringtone Mobile Application
          </TypographyP>
          <TypographyP className="font-mono ">
            Ryng is a cross-platform React Native (Expo) app for turning songs into ringtones, with Spotify-powered track search, an interactive waveform trimmer, and on-device export through the native share sheet.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">
              <strong>Waveform Generation:</strong> The server decodes audio through FFmpeg into mono 8 kHz float32 PCM, downsamples it into amplitude buckets, and returns normalized peaks for real-time trim-range visualization.
            </li>
            <li className="font-mono">
              <strong>Lossless Trimming:</strong> FFmpeg stream copy with on-the-fly preview streaming of selected ranges and automatic temporary-file cleanup.
            </li>
            <li className="font-mono">
              <strong>Spotify Integration:</strong> OAuth 2.0 client-credentials flow with token caching and proactive refresh.
            </li>
            <li className="font-mono">
              <strong>Audio Playback:</strong> HTML5 audio bridged into React Native through a bidirectional WebView message channel, with no native modules.
            </li>
          </ul>
        </div>
      );
    },
  },
];

export default projects;
