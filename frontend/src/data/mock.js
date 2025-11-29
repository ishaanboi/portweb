// Mock data for Ishaan Pant's cyberpunk portfolio

export const personalInfo = {
  name: "Ishaan Pant",
  title: "Full-Stack Developer & AI/ML Enthusiast",
  tagline: "Building the future with code and algorithms",
  email: "i.ishaanpant21@gmail.com",
  phone: "+91 9755959731",
  github: "ishaanboi",
  linkedin: "ishaanpant",
  bio: "Computer Science undergraduate at Manipal University Jaipur specializing in full-stack development and applied AI. Experienced with the MERN stack, Python, and ML projects, with strong problem-solving and teamwork skills.",
  location: "Jaipur, India",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ishaan"
};

export const skills = {
  languages: [
    { name: "Python", level: 90 },
    { name: "JavaScript (ES6+)", level: 88 },
    { name: "C++", level: 80 },
    { name: "SQL", level: 75 }
  ],
  webTech: [
    { name: "React", level: 85 },
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 85 },
    { name: "MongoDB", level: 80 },
    { name: "REST APIs", level: 88 },
    { name: "JWT", level: 80 }
  ],
  aiML: [
    { name: "TensorFlow", level: 75 },
    { name: "PyTorch", level: 75 },
    { name: "NLP", level: 80 },
    { name: "OpenCV", level: 70 },
    { name: "Scikit-learn", level: 80 },
    { name: "Pandas/NumPy", level: 85 }
  ],
  tools: [
    { name: "Git/GitHub", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Jupyter Notebook", level: 85 },
    { name: "Overleaf", level: 70 }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Hiver - Research Collaboration Platform",
    description: "Developed a platform for uploading and sharing research papers with profiles, messaging, and a friend system. Built with MERN stack featuring secure authentication and file uploads.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "File Upload"],
    year: "2025",
    type: "Web Application",
    highlights: [
      "Secure user authentication system",
      "Real-time messaging functionality",
      "File upload and management",
      "Social networking features"
    ]
  },
  {
    id: 2,
    title: "PythonStock – Stock Market Analyzer",
    description: "Built a comprehensive stock analysis tool using yfinance API with SMA, EMA, RSI, and MACD indicators. Features automated buy/no-buy recommendations and visual plotting with matplotlib.",
    technologies: ["Python", "yfinance", "Matplotlib", "Pandas", "NumPy"],
    year: "2024",
    type: "Data Analysis Tool",
    highlights: [
      "Technical indicator calculations (SMA, EMA, RSI, MACD)",
      "Automated trading recommendations",
      "Data visualization with matplotlib",
      "Real-time stock data integration"
    ]
  },
  {
    id: 3,
    title: "Hate Speech Detection & Mitigation",
    description: "Built a Python NLP system to classify and filter toxic text. Designed a modular codebase for preprocessing, training, and mitigation logic with high accuracy.",
    technologies: ["Python", "NLP", "TensorFlow", "Scikit-learn", "NLTK"],
    year: "2024",
    type: "AI/ML Project",
    highlights: [
      "Text classification using NLP",
      "Modular architecture design",
      "Preprocessing pipeline",
      "Model training and evaluation"
    ]
  }
];

export const experience = [
  {
    id: 1,
    company: "Clear Trail Technologies",
    role: "Software Development Intern",
    duration: "June 2025 - July 2025",
    type: "Internship",
    responsibilities: [
      "Built a freelance platform using the MERN stack with role-based dashboards",
      "Developed REST APIs for authentication and project management",
      "Optimized MongoDB queries for improved performance",
      "Managed Git branching workflows for team collaboration"
    ],
    technologies: ["MERN Stack", "REST APIs", "MongoDB", "Git"]
  },
  {
    id: 2,
    company: "Glitch Esports Society",
    role: "Operations Manager",
    duration: "Jan 2023 - Jan 2025",
    type: "Leadership",
    responsibilities: [
      "Oversaw technical operations for 50+ members",
      "Managed live streams using OBS, Twitch, and YouTube",
      "Automated workflows with Discord bots, Trello, and Google Workspace",
      "Analyzed participation data to improve scheduling and event logistics"
    ],
    technologies: ["OBS", "Discord Bots", "Trello", "Google Workspace"]
  }
];

export const education = [
  {
    id: 1,
    institution: "Manipal University Jaipur",
    degree: "B.Tech in Computer Science Engineering",
    duration: "2023 - 2027",
    status: "Pursuing"
  }
];

export const certifications = [
  {
    id: 1,
    name: "Algorithms for Searching, Sorting, and Indexing",
    issuer: "University of Colorado Boulder",
    platform: "Coursera",
    year: "2024"
  },
  {
    id: 2,
    name: "Fundamentals of Network Communication",
    issuer: "University of Colorado System",
    platform: "Coursera",
    year: "2024"
  },
  {
    id: 3,
    name: "Ordered Data Structures",
    issuer: "University of Illinois Urbana-Champaign",
    platform: "Coursera",
    year: "2024"
  },
  {
    id: 4,
    name: "Introduction to Relational Databases",
    issuer: "Illinois Tech",
    platform: "Coursera",
    year: "2024"
  },
  {
    id: 5,
    name: "Relational Database Implementation and Applications",
    issuer: "Illinois Tech",
    platform: "Coursera",
    year: "2024"
  }
];
