// All site content lives here. Edit this file to update the portfolio.
// Anything marked TODO is a placeholder or unconfirmed detail to fill in.

export const profile = {
  name: "Kumari Rashmi",
  role: "Full Stack Engineer",
  tagline:
    "I build full-stack web applications with React, Next.js, Node.js and NestJS, and I'm passionate about AI and problem-solving.",
  about: [
    "I'm a full stack engineer based in Bangalore and currently a Technical Lead at MResult. I work across the stack, from React and Next.js frontends to Node.js and NestJS services, REST APIs, and cloud infrastructure on AWS.",
    "Before MResult, I built internal applications and backend services at Coding Sheep and Kaamwork, and I started out as a Graduate Research and Teaching Assistant at IIT Bhubaneswar, helping students learn programming and data analysis.",
  ],
  skills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "REST APIs",
    "MongoDB",
    "MySQL",
    "AWS",
  ],
  location: "Bangalore, India",
  email: "kr18@iitbbs.ac.in",
  resumeUrl: "/resume.pdf", // Drop your resume at public/resume.pdf
  socials: [
    { label: "GitHub", href: "https://github.com/Kr18-creator" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krashmi-in/" },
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
    title: "Video Recommendation System",
    description:
      "A backend service that recommends videos based on what a user is currently watching, using their session history to rank suggestions.",
    tech: ["NestJS", "TypeScript", "MongoDB"],
    github: "https://github.com/Kr18-creator/video-session",
  },
  {
    title: "Identity Reconciliation API",
    description:
      "A REST API that links contact records that share an email or phone number, so one person's scattered identities resolve to a single primary contact.",
    tech: ["Node.js", "JavaScript", "MySQL"],
    github: "https://github.com/Kr18-creator/identity-reconcillation",
  },
  {
    title: "Chatty",
    description:
      "A real-time chat app for talking to a consultation bot, with instant message rendering, loading states, and clear error handling when a bot response fails.",
    tech: ["React", "TypeScript", "Vite", "styled-components"],
    github: "https://github.com/Kr18-creator/chatty",
  },
  {
    title: "Crochet Store",
    description:
      "An online storefront for crochet products, with a Next.js frontend and a separate Node.js backend.", // TODO: confirm and add key features
    tech: ["Next.js", "JavaScript", "Node.js"],
    github: "https://github.com/Kr18-creator/crochet-store",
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
    title: "Technical Lead",
    org: "MResult",
    period: "TODO – Present",
    points: [
      "Lead full-stack development and technical direction for the team.", // TODO: add specific projects and impact
    ],
  },
  {
    title: "Senior Full Stack Engineer",
    org: "Coding Sheep",
    period: "TODO",
    points: [
      "Built an Advanced Identifier Service that streamlined GST invoice uploads for 350+ airlines.",
    ],
  },
  {
    title: "Full Stack Engineer", // TODO: confirm exact title
    org: "Kaamwork",
    period: "TODO",
    points: [
      "Worked on internal application development and system optimization.", // TODO: add specifics
    ],
  },
  {
    title: "Graduate Research & Teaching Assistant",
    org: "IIT Bhubaneswar",
    period: "TODO",
    points: ["Helped students learn programming and data analysis."],
  },
];

export const education: TimelineItem[] = [
  {
    title: "TODO: Degree, Branch",
    org: "IIT Bhubaneswar",
    period: "TODO",
    points: [],
  },
];
