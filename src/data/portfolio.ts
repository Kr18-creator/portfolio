// All site content lives here. Edit this file to update the portfolio.
// Anything marked TODO is a placeholder to replace with your real details.

export const profile = {
  name: "Your Name", // TODO
  role: "Software Engineer", // TODO
  tagline:
    "I build clean, fast, and reliable software. This line is a placeholder for a one-sentence intro.", // TODO
  about: [
    "TODO: A short paragraph about who you are, what you work on, and what you care about.",
    "TODO: A second paragraph about your interests, what you're learning, or what you're looking for next.",
  ],
  location: "India", // TODO
  email: "kr18@iitbbs.ac.in",
  resumeUrl: "/resume.pdf", // Drop your resume at public/resume.pdf
  socials: [
    { label: "GitHub", href: "https://github.com/Kr18-creator" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle" }, // TODO
  ],
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Project One", // TODO
    description:
      "What the project does, the problem it solves, and one result or detail worth highlighting.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    github: "https://github.com/Kr18-creator",
  },
  {
    title: "Project Two", // TODO
    description:
      "What the project does, the problem it solves, and one result or detail worth highlighting.",
    tech: ["Python", "FastAPI", "PostgreSQL"],
    github: "https://github.com/Kr18-creator",
  },
  {
    title: "Project Three", // TODO
    description:
      "What the project does, the problem it solves, and one result or detail worth highlighting.",
    tech: ["React", "Node.js"],
    github: "https://github.com/Kr18-creator",
  },
];

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: TimelineItem[] = [
  {
    title: "Role Title", // TODO
    org: "Company Name", // TODO
    period: "20XX – Present",
    points: [
      "TODO: What you built or owned, with a measurable impact if possible.",
      "TODO: Another responsibility or achievement.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    title: "Degree, Branch", // TODO
    org: "IIT Bhubaneswar",
    period: "20XX – 20XX", // TODO
    points: ["TODO: CGPA, relevant coursework, or notable activities."],
  },
];
