// Edit all portfolio content here.
import resumeAsset from "../assets/Samiksha_Alhat_Resume.pdf.asset.json";

export const profile = {
  name: "Samiksha Alhat",
  title: "Aspiring AI/ML Engineer | Software Developer",
  location: "Pune, India",
  intro:
    "Computer Engineering student who enjoys turning ideas into working software — from full-stack web apps to data-driven tools. Currently seeking AI/ML Engineering and Software Development internships.",
  resumeUrl: resumeAsset.url,
  linkedin: "https://www.linkedin.com/in/samiksha-alhat-56a288352/",
  github: "https://github.com/Samiksha95839",
  email: "samikshagalhat95@gmail.com",
};

export const about = [
  "I'm a Computer Engineering student at Dr. D. Y. Patil Institute of Technology, Pimpri, Pune. I like learning by building — taking a concept from a blank page to something people can actually use.",
  "My main interests are artificial intelligence, machine learning and software development. I'm especially curious about how AI can make everyday tools smarter, from career guidance to analytics.",
  "I'm looking for internships where I can learn from experienced engineers, contribute to real projects and grow into a well-rounded AI/ML engineer.",
];

export const interests = ["Machine Learning", "Generative AI", "Full-Stack Development", "Data Analytics", "Cloud"];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["Python", "JavaScript", "SQL", "C"] },
  { group: "Web Development", items: ["HTML", "CSS", "Node.js", "Express.js", "REST APIs"] },
  { group: "Database", items: ["MongoDB", "SQL", "DBMS"] },
  { group: "AI/ML", items: ["Machine Learning Fundamentals", "Natural Language Processing (NLP)"] },
  { group: "Tools", items: ["Visual Studio Code", "Microsoft Excel"] },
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
      "A full-stack platform helping students explore courses, colleges, eligibility criteria and career pathways after Classes 10 and 12.",
    highlights: [
      "Responsive pages for registration, login, college exploration and profile management",
      "Backend REST APIs with Node.js and Express.js, MongoDB for course data",
      "AI-powered recommendations are a future enhancement, not yet implemented",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/Samiksha95839",
  },
  {
    name: "AI-Powered Job and Placement Analytics System",
    status: "In progress",
    statusNote: "Concept & design stage",
    description:
      "A system concept for organising student skills, projects and academic information alongside job requirements.",
    highlights: [
      "Skill-matching and skill-gap analysis against relevant job roles",
      "AI/ML career recommendations and placement analytics planned, not yet implemented",
    ],
    tech: ["Python", "SQL", "Machine Learning", "NLP", "Data Visualization"],
    link: "https://github.com/Samiksha95839",
  },
  {
    name: "TraceSphere",
    status: "Completed",
    statusNote: "Completed",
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
    place: "Pimpri, Pune · Sep 2024 – Jun 2028",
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
