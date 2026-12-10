// All site content lives here. Edit this file to update the portfolio.
// Anything marked TODO is a placeholder or unconfirmed detail to fill in.

// Resume-backed portfolio content.

export const profile = {
  name: "Kumari Rashmi",
  role: "AI · Backend Engineer · Technical Lead",
  tagline:
    "Technical Lead and backend engineer who designs, ships and scales intelligent systems—from GenAI and RAG platforms to forecasting engines and real-time distributed services.",
  about: [
    "I am an engineer driven by complex problems and measurable outcomes. Across MResult, Gamers Tag, Kaamwork and Apty, I have owned systems end to end—from system architecture and backend development to AI integration, team leadership and production delivery.",
    "My work spans pharmaceutical analytics, supply-chain intelligence, agentic AI, real-time communities and enterprise operations. I build with Python, FastAPI, RAG, LLM integrations, Node.js and event-driven architectures—turning ambiguous requirements into reliable, scalable products.",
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
      "Architected a unified supply-chain command centre for 25+ planners across 17 distribution centres, eliminating fragmented reporting and saving 30+ hours every week.",
      "Built an intelligent cross-plant recommendation engine that reduced stockouts by 37% and drove $25M in inventory disposition savings.",
      "Engineered material-master validation and scraping pipelines that corrected 10M+ records and reduced data errors by nearly 30%.",
      "Led Metis end to end for Pfizer—a RAG-powered Jira task platform serving 10,000+ users and reducing ticket-writing time by 70%.",
      "Directed a 10-person cross-functional team across engineering, QA and prompt design; owned architecture, sprint planning and code reviews while expanding the engagement by ₹30 lakh.",
    ],
  },
  {
    title: "Senior Backend Engineer",
    org: "Gamers Tag",
    period: "Aug 2022 — Dec 2023 · May 2024 — May 2025",
    points: [
      "Architected distributed REST and event-driven WebSocket services with Redis, improving latency by 20% across live tournament, chat and community features.",
      "Designed GT Job and GT News recommendation systems using user interests and engagement signals, supported by n8n and AI-assisted content pipelines.",
      "Automated 80% of operational workflows and reduced manual workforce requirements by 65% through scalable ingestion and content-processing systems.",
      "Led the JavaScript-to-TypeScript migration and re-architected PostgreSQL into Neo4j, improving graph-based social and team analytics by 3x.",
    ],
  },
  {
    title: "Software Development Engineer",
    org: "Kaamwork",
    period: "Jan 2024 — Apr 2024",
    points: [
      "Owned invoicing and employee-onboarding systems across 15+ companies—from contract-to-invoice APIs to backend services powering the client dashboard.",
      "Diagnosed and resolved critical payroll and wallet-management defects, restoring accurate, reliable payouts for day-to-day operations.",
    ],
  },
  {
    title: "Research and Development Engineer",
    org: "Apty",
    period: "Jun 2021 — Aug 2022",
    points: [
      "Built a global tenant and employee dashboard, then migrated its data layer to a distributed database—reducing database queries by 50%.",
      "Designed and executed 500+ test cases across core product flows and served as on-call engineer for customer issues, triage and feature delivery.",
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
