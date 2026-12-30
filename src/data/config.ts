const config = {
  title: "Ishaan Pant | Full Stack Developer",
  description: {
    long: "Explore the portfolio of Ishaan Pant, a full-stack developer building backend microservices, web and mobile apps, and AI-powered products. Discover my projects including BioGuard AI and Ryng. Let's build something amazing together!",
    short:
      "Discover the portfolio of Ishaan Pant, a full-stack developer building backend microservices, web and mobile apps, and AI-powered products.",
  },
  keywords: [
    "Ishaan Pant",
    "portfolio",
    "full-stack developer",
    "backend developer",
    "web development",
    "microservices",
    "Node.js",
    "Express.js",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "MERN stack",
    "BioGuard AI",
    "Ryng",
  ],
  author: "Ishaan Pant",
  email: "i.ishaanpant21@gmail.com",
  site: "https://ishaanpant-portfolio.vercel.app",

  // set githubRepo to a public repo name to show the stars button in the header
  githubUsername: "ishaanboi",
  githubRepo: "portweb",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/ishaan-pant-56327a251/",
    github: "https://github.com/ishaanboi",
  },
};
export { config };
