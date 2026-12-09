// All site content lives here. Edit this file to update the portfolio.
// Anything marked TODO is a placeholder or unconfirmed detail to fill in.

// Resume-backed portfolio content.

export const profile = {
  name: "Kumari Rashmi",
  role: "AI · Backend Engineer · Technical Lead",
  tagline:
    "Backend and GenAI engineer with 5+ years of experience across MResult, Gamers Tag, Kaamwork and Apty, designing and shipping production systems end to end.",
  about: [
    "I'm a backend and GenAI engineer with experience at MResult, Gamers Tag, Kaamwork and Apty, currently leading AI and analytics platforms for pharmaceutical clients including Pfizer, Eli Lilly and Revvity.",
    "I specialize in Python, FastAPI, RAG and agentic AI systems, forecasting analytics and data pipelines—alongside real-time, event-driven Node.js and TypeScript backends, distributed systems, and scalable onboarding and invoicing platforms.",
  ],
  skills: [
    "Python", "SQL", "TypeScript", "JavaScript", "Bash",
    "FastAPI", "Flask", "Django", "REST APIs", "WebSockets", "Node.js", "NestJS",
    "RAG", "Agentic Workflows", "LLM Integration", "Forecasting", "n8n", "ETL",
    "Databricks", "PostgreSQL", "MySQL", "Neo4j", "Redis", "AWS", "Docker", "Sentry", "Git",
    "React", "Next.js",
  ],
  location: "Bengaluru, India",
  email: "kr18@iitbbs.ac.in",
  phone: "+91 7700898293",
  resumeUrl: "/Kumari_Rashmi_Resume.pdf",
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
    title: "Metis",
    description:
      "An end-to-end AI task generation platform for Pfizer that grounds Jira tasks in organizational knowledge and automatically synchronizes generated tasks and test cases.",
    tech: ["Python", "RAG", "FastAPI", "Jira", "TestRail"],
  },
  {
    title: "Supply Chain Analytics",
    description:
      "A Revvity planning platform for demand forecasting, inventory allocation and stock recommendations across 17 distribution centres.",
    tech: ["Python", "FastAPI", "Forecasting", "Databricks"],
  },
  {
    title: "Gamers Tag Platform",
    description:
      "A real-time tournament, chat and community platform backed by distributed REST and event-driven WebSocket services with Redis. Includes GT Job and GT News recommendation systems that suggest relevant jobs and news using user interests, engagement signals and AI-assisted content processing.",
    tech: ["Node.js", "TypeScript", "WebSockets", "Redis", "Neo4j", "Python", "AI / ML", "Content Pipelines", "n8n", "Recommendations"],
  },
  {
    title: "Sciquery & Assay Portal",
    description:
      "Internal Eli Lilly data platforms that give pharmaceutical scientists self-service access to research and assay data.",
    tech: ["Python", "SQL", "Data Platforms", "Backend"],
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
    org: "MResult Technologies",
    period: "May 2025 — Present",
    points: [
      "Built a supply chain planning view for 25+ planners across 17 distribution centres, saving 30+ reporting hours every week.",
      "Reduced stockouts by 37% with a cross-plant stock recommendation engine and cut inventory disposition costs by $25M.",
      "Corrected 10M+ material master records, reducing data errors by nearly 30%.",
      "Designed and led Pfizer's Metis platform end to end, serving 10,000+ users and saving 70% of ticket-writing time.",
      "Led a 10-person cross-functional team and expanded the Pfizer engagement by ₹30 lakh.",
    ],
  },
  {
    title: "Senior Backend Engineer",
    org: "Gamers Tag",
    period: "Aug 2022 — Dec 2023 · May 2024 — May 2025",
    points: [
      "Architected REST and event-driven WebSocket services with Redis, reducing latency by 20% for concurrent users.",
      "Automated 80% of operational workflows with n8n and AI-assisted content processing, reducing manual workforce needs by 65%.",
      "Migrated JavaScript services to TypeScript and re-architected PostgreSQL data into Neo4j, improving graph query performance 3x.",
      "Built GT Job and GT News recommendation systems to deliver personalized jobs and news using user interests, engagement signals and AI-assisted content processing.",
    ],
  },
  {
    title: "Software Development Engineer",
    org: "Kaamwork",
    period: "Jan 2024 — Apr 2024",
    points: [
      "Led invoicing and onboarding systems across 15+ companies, designing APIs and backend services for contract-to-invoice workflows.",
      "Resolved critical payroll-generation and wallet-management bugs, restoring accurate payouts.",
    ],
  },
  {
    title: "Research and Development Engineer",
    org: "Apty",
    period: "Jun 2021 — Aug 2022",
    points: [
      "Built the global tenant dashboard and migrated data to a distributed database, reducing database queries by 50%.",
      "Designed and executed 500+ test cases and served as on-call engineer for customer issue resolution.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    title: "Master of Technology",
    org: "IIT Bhubaneswar",
    period: "May 2021",
    points: ["Teaching Assistant · Design & Analysis of Algorithms"],
  },
];
