
export const profile = {
  name: "Prashant Kumar Chaturvedi",
  username: "prashantkumarchaturvedi56-gif",
  role: "Software Developer | AI/ML Enthusiast",
  education: "B.Tech CSE (Artificial Intelligence & Machine Learning)",
  college: "LNCT Group of Colleges, Bhopal",
  location: "India",
  motto: "Going Beyond Imagination",

  github: "https://github.com/prashantkumarchaturvedi56-gif",
  linkedin: "",
  email: "",
  resume: "",

  bio: "Passionate about software development, artificial intelligence, problem-solving and building innovative digital solutions."
};

export const projects = [
  {
    id: "01",
    name: "EventSphere",
    icon: "📅",
    category: "FULL STACK",
    description:
      "Full-stack event management system with authentication, role-based access control and automated CI testing.",
    technologies: [
      "React",
      ".NET",
      "C#",
      "SQL Server",
      "JWT",
      "GitHub Actions"
    ],
    github: ""
  },
  {
    id: "02",
    name: "TasdiqCert",
    icon: "🛡️",
    category: "SECURITY",
    description:
      "Secure digital certificate verification platform using SHA-256 hashing and QR-based verification.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "SHA-256"
    ],
    github: ""
  },
  {
    id: "03",
    name: "RGPV Study Companion",
    icon: "📚",
    category: "EDUCATION",
    description:
      "Academic resource platform designed to support university students.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github:
      `${profile.github}/RGPV-study-companion`
  },
  {
    id: "04",
    name: "CrisisApp",
    icon: "🚨",
    category: "PUBLIC SAFETY",
    description:
      "Crisis response application focused on emergency assistance and public safety.",
    technologies: [],
    github: `${profile.github}/CrisisApp`
  },
  {
    id: "05",
    name: "ML-BASIC-STATS",
    icon: "🤖",
    category: "AI / ML",
    description:
      "Exploration of machine learning fundamentals and statistical concepts.",
    technologies: ["Python", "Machine Learning"],
    github: `${profile.github}/ML-BASIC-STATS`
  },
  {
    id: "06",
    name: "E-comm",
    icon: "🛒",
    category: "WEB DEVELOPMENT",
    description:
      "E-commerce application developed using TypeScript.",
    technologies: ["TypeScript"],
    github: `${profile.github}/E-comm`
  }
];

export const skills = {
  "Programming Languages": [
    "Java", "Python", "C#", "JavaScript", "TypeScript"
  ],

  "Frontend Development": [
    "React", "HTML5", "CSS3", "Vite"
  ],

  "Backend Development": [
    "Node.js", "Express.js", ".NET"
  ],

  "Databases": [
    "MongoDB", "SQL Server", "SQL"
  ],

  "AI & Machine Learning": [
    "Machine Learning", "NumPy", "Pandas",
    "Scikit-learn"
  ],

  "DevOps & Tools": [
    "Git", "GitHub", "GitHub Actions",
    "Postman", "VS Code"
  ],

  "Core Computer Science": [
    "DSA", "OOP", "DBMS",
    "Operating Systems", "Computer Networks"
  ],

  "Enterprise Platforms": [
    "ServiceNow"
  ]
};

export const certifications = [
  {
    name: "Certified System Administrator",
    shortName: "CSA",
    issuer: "ServiceNow",
    icon: "🏆"
  },
  {
    name: "Certified Application Developer",
    shortName: "CAD",
    issuer: "ServiceNow",
    icon: "🏅"
  }
];
