// Edit all portfolio content here.
export const profile = {
  name: "Samiksha Alhat",
  title: "Aspiring AI/ML Engineer | Software Developer",
  location: "Pune, India",
  intro:
    "Computer Engineering student who enjoys turning ideas into working software — from full-stack web apps to data-driven tools. Currently seeking AI/ML Engineering and Software Development internships.",
  // Replace with "/resume.pdf" once the file is in /public
  resumeUrl: "https://www.linkedin.com/in/samiksha-alhat-56a288352/",
  linkedin: "https://www.linkedin.com/in/samiksha-alhat-56a288352/",
  github: "https://github.com/Samiksha95839",
};

export const about = [
  "I'm a Computer Engineering student at Dr. D. Y. Patil Institute of Technology, Pimpri, Pune. I like learning by building — taking a concept from a blank page to something people can actually use.",
  "My main interests are artificial intelligence, machine learning and software development. I'm especially curious about how AI can make everyday tools smarter, from career guidance to analytics.",
  "I'm looking for internships where I can learn from experienced engineers, contribute to real projects and grow into a well-rounded AI/ML engineer.",
];

export const interests = ["Machine Learning", "Generative AI", "Full-Stack Development", "Data Analytics", "Cloud"];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["Python", "Java", "C++", "JavaScript"] },
  { group: "Web Development", items: ["HTML", "CSS", "React", "Node.js", "REST APIs"] },
  { group: "Database", items: ["SQL", "MySQL", "MongoDB"] },
  { group: "AI/ML", items: ["NumPy", "Pandas", "Scikit-learn", "Generative AI", "Prompt Engineering"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Google Cloud", "Jupyter"] },
];

export type ProjectStatus = "In progress" | "Completed";
export const projects: {
  name: string;
  status: ProjectStatus;
  statusNote: string;
  description: string;
  highlights: string[];
  tech: string[];
  link?: string;
}[] = [
  {
    name: "CareerPath AI",
    status: "In progress",
    statusNote: "Frontend & backend implemented · AI features pending",
    description:
      "A career guidance platform that helps students explore career paths and plan their learning journey.",
    highlights: [
      "Frontend and backend are implemented and working",
      "AI-powered recommendations are planned and not yet built",
    ],
    tech: ["React", "Node.js", "Database", "AI (planned)"],
    link: "https://github.com/Samiksha95839",
  },
  {
    name: "AI-Powered Job and Placement Analytics System",
    status: "In progress",
    statusNote: "Under development",
    description:
      "An analytics system designed to explore job and placement data and surface useful insights for students and placement teams.",
    highlights: ["Data analysis of placement trends", "Planned AI-driven insights and dashboards"],
    tech: ["Python", "Pandas", "SQL", "Machine Learning"],
    link: "https://github.com/Samiksha95839",
  },
  {
    name: "TraceSphere",
    status: "In progress",
    statusNote: "Under development",
    description: "A tracking and tracing project focused on organising and following information in one place.",
    highlights: ["Clean, structured data flow", "Built as a hands-on learning project"],
    tech: ["JavaScript", "Web", "Database"],
    link: "https://github.com/Samiksha95839",
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering — Computer Engineering",
    school: "Dr. D. Y. Patil Institute of Technology",
    place: "Pimpri, Pune",
  },
];

export const certifications: { name: string; issuer: string }[] = [
  { name: "AI Fluency", issuer: "Anthropic" },
  { name: "Claude 101", issuer: "Anthropic" },
  { name: "Introduction to Generative AI and Agents", issuer: "Microsoft" },
  { name: "Applied Skills: AI", issuer: "Microsoft" },
  { name: "SQL", issuer: "HackerRank" },
  { name: "10 Skill Badges (2026)", issuer: "Google Cloud" },
  { name: "Full Stack Web Development", issuer: "Certification" },
];
