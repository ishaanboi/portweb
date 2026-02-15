const config = {
  title: "Ishaan Pant | Full Stack Developer",
  description: {
    long: "Explore the portfolio of Ishaan Pant, a full-stack developer and AI enthusiast specializing in interactive web experiences, ML projects, and innovative solutions. Discover my projects including Solace AI and BioGuard. Let's build something amazing together!",
    short:
      "Discover the portfolio of Ishaan Pant, a full-stack developer creating interactive web experiences and AI-powered solutions.",
  },
  keywords: [
    "Ishaan Pant",
    "portfolio",
    "full-stack developer",
    "AI engineer",
    "web development",
    "machine learning",
    "React",
    "Next.js",
    "Python",
    "TensorFlow",
    "MERN stack",
    "BioGuard",
    "Solace AI",
  ],
  author: "Ishaan Pant",
  email: "i.ishaanpant21@gmail.com",
  site: "https://ishaanpantportfolio.vercel.app",

  // for github stars button
  githubUsername: "ishaanboi",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/ishaanpant",
    instagram: "",
    facebook: "",
    github: "https://github.com/ishaanboi",
  },
};
export { config };
