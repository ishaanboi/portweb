import {
    // Add icon imports here later if needed or usage strings
} from "lucide-react";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Web Developer",
        icon: "web",
    },
    {
        title: "React Native Developer",
        icon: "mobile",
    },
    {
        title: "Backend Developer",
        icon: "backend",
    },
    {
        title: "AI Engineer",
        icon: "creator",
    },
];

const technologies = [
    {
        name: "HTML 5",
        icon: "html",
        color: "#E34F26",
    },
    {
        name: "CSS 3",
        icon: "css",
        color: "#1572B6",
    },
    {
        name: "JavaScript",
        icon: "javascript",
        color: "#F7DF1E",
    },
    {
        name: "TypeScript",
        icon: "typescript",
        color: "#3178C6",
    },
    {
        name: "React JS",
        icon: "reactjs",
        color: "#61DAFB",
    },
    {
        name: "Next JS",
        icon: "nextjs",
        color: "#000000",
    },
    {
        name: "Tailwind CSS",
        icon: "tailwind",
        color: "#06B6D4",
    },
    {
        name: "Node JS",
        icon: "nodejs",
        color: "#339933",
    },
    {
        name: "MongoDB",
        icon: "mongodb",
        color: "#47A248",
    },
    {
        name: "Three JS",
        icon: "threejs",
        color: "#000000",
    },
    {
        name: "git",
        icon: "git",
        color: "#F05032",
    },
    {
        name: "figma",
        icon: "figma",
        color: "#F24E1E",
    },
    {
        name: "docker",
        icon: "docker",
        color: "#2496ED",
    },
];

const experiences = [
    {
        title: "Software Development Intern",
        company_name: "Clear Trail Technologies",
        icon: "company", // placeholder
        iconBg: "#383E56",
        date: "June 2025 - July 2025",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "Technical Lead",
        company_name: "Glitch Esports Society",
        icon: "company",
        iconBg: "#E6DEDD",
        date: "Jan 2023 - Jan 2025",
        points: [
            "Leading technical initiatives and managing development teams.",
            "Organizing esports events and managing technical infrastructure.",
        ],
    },
];

const projects = [
    {
        name: "Solace AI",
        description:
            "Advanced AI platform for mental health support and guidance. (Coming Soon)",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "openai",
                color: "green-text-gradient",
            },
            {
                name: "tailwind",
                color: "pink-text-gradient",
            },
        ],
        image: "/project-placeholder.png",
        source_code_link: "", // No link
        live_link: "",
    },
    {
        name: "BioGuard",
        description:
            "Drowsiness Detection System ensuring driver safety through real-time monitoring and alerts.",
        tags: [
            {
                name: "python",
                color: "blue-text-gradient",
            },
            {
                name: "opencv",
                color: "green-text-gradient",
            },
            {
                name: "dlib",
                color: "pink-text-gradient",
            },
        ],
        image: "/project-placeholder.png",
        source_code_link: "https://github.com/ishaanboi", // Assuming github link
        live_link: "https://guard-bio.vercel.app",
    },
];

export { services, technologies, experiences, projects };
