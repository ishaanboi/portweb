"use client";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import Masonry from "../ui/Masonry";

const techStack = [
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", text: "JavaScript", color: "#F0DB4F" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", text: "TypeScript", color: "#3178C6" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", text: "Python", color: "#3776AB" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", text: "C++", color: "#00599C" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", text: "Node.js", color: "#339933" },
  { image: "/assets/icons/express.svg", text: "Express.js", color: "#ffffff" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg", text: "Redis", color: "#DC382D" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", text: "React", color: "#61DAFB" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", text: "Next.js", color: "#ffffff" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactnative/reactnative-original.svg", text: "React Native", color: "#61DAFB" },
  { image: "/assets/icons/expo.svg", text: "Expo", color: "#ffffff" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", text: "Tailwind CSS", color: "#06B6D4" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", text: "PostgreSQL", color: "#336791" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", text: "MongoDB", color: "#47A248" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg", text: "Firebase", color: "#FFCA28" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuredevops/azuredevops-original.svg", text: "Azure DevOps", color: "#0078D7" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", text: "Git", color: "#F05032" },
  { image: "/assets/icons/ffmpeg.svg", text: "FFmpeg", color: "#007808" },
  { image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg", text: "Postman", color: "#FF6C37" },
  { image: "/assets/icons/gemini.svg", text: "Google Gemini", color: "#8E75B2" },
];

const masonryItems = techStack.map((tech, index) => ({
  id: index,
  img: tech.image,
  name: tech.text,
  color: tech.color,
  height: index % 3 === 0 ? 400 : index % 2 === 0 ? 300 : 350, // More varied heights
}));

const SkillsSection = () => {
  return (
    <SectionWrapper id="skills" className="w-full min-h-screen py-20 pointer-events-auto">
      <SectionHeader id="skills" title="Tech Stack" desc="My growing arsenal of tools" />

      <div className="w-full mt-12 px-2 md:px-8">
        <Masonry
          items={masonryItems}
          stagger={0.08}
          duration={0.8}
          ease="back.out(1.2)"
          animateFrom="bottom"
          scaleOnHover={true}
          hoverScale={1.02}
        />
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
