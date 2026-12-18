export const SKILLS = [
  {
    cat: "Languages",
    title: "Programming",
    tags: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    cat: "Backend",
    title: "Backend & Frameworks",
    tags: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    cat: "Data",
    title: "Database",
    tags: ["MySQL", "ChromaDB (Vector Database)"],
  },
  {
    cat: "AI",
    title: "Gen AI",
    tags: [
      "LLM API Integration",
      "RAG",
      "AI Agents",
      "LangChain",
      "LangGraph",
      "Function Calling",
      "Prompt Engineering",
      "MCP",
    ],
  },
  {
    cat: "Infrastructure",
    title: "Cloud & DevOps",
    tags: [
      "AWS IAM",
      "EC2",
      "S3",
      "Lambda",
      "RDS",
      "CloudWatch",
      "SQS",
      "Elastic Beanstalk",
      "ECS",
      "Docker",
    ],
  },
  {
    cat: "Tooling",
    title: "Tools & Practices",
    tags: ["Git", "GitHub", "Postman", "Claude Code", "Agile", "Scrum"],
  },
];

export const EXPERIENCE = [
  {
    company: "Independent Upskilling & Projects",
    badge: null,
    period: "Jan 2026 – Present",
    role: "Generative AI",
    bullets: [
      "Upskilled in Generative AI by building end-to-end projects involving RAG systems and AI agents (see Projects).",
    ],
  },
  {
    company: "Razor Group",
    badge: "formerly Infinite Commerce",
    period: "Feb 2025 – Dec 2025",
    role: "Software Engineer 1 · Remote",
    bullets: [
      "Ownership: Served as the sole engineer responsible for managing data ingestion across the entire analytics platform.",
      "API Integration: Managed integrations with Amazon (SP-API, Ads), Walmart (Marketplace, Ads) and eBay with OAuth, rate limit handling, and async report retrieval, giving 200+ sellers access to orders, inventory, and ads data.",
      "Data Ingestion Pipeline: Built scalable data pipelines using SQS and Elastic Beanstalk, with a scheduled cron service publishing jobs to a queue and a data processor consuming them asynchronously, storing 30,000+ reports per day in S3.",
      "Browser Automation: Built Playwright automation for Amazon Seller Central that handles login, session cookie reuse, and TOTP-based authentication, extracting 5+ report types per account with resumable execution after failures.",
      "Failure Recovery: Built an automated recovery mechanism that parses failure logs, reconstructs job payloads, and requeues them to SQS for reprocessing, eliminating manual intervention and saving about 7 hours weekly.",
      "Monitoring & Alerting: Built CloudWatch dashboards and email alerts using Logs Insights queries to group failures by category, speeding up root cause analysis and keeping the failure rate below 1%.",
      "Cost Optimization: Cut AWS costs by 30% by migrating workloads from EC2 to ECS Fargate, adding time-based scheduling to reduce idle time, and right-sizing servers and databases using utilization monitoring.",
    ],
  },
  {
    company: "DemandHelm",
    badge: null,
    period: "Oct 2023 – Jan 2025",
    role: "Software Engineer 1 · Remote",
    bullets: [
      "API Integration: Managed integration with Amazon Marketing Cloud (AMC) APIs, including timely migrations, OAuth authentication and rate-limit handling, enabling 30+ sellers to access advertising performance data.",
      "PDF Report Delivery: Built scheduled cron jobs that run predefined queries on Amazon Marketing Cloud, then process the results from S3 through a Lambda using Puppeteer to generate PDF reports and email them to clients.",
      "Workflow Automation: Built a Node.js service that auto-provisions S3 buckets, policies, and Lambda triggers on brand sign-up via the AWS SDK, cutting data onboarding from 2–3 days to minutes.",
      "Historical Data Backfilling: Automated backfills for new brand signups using dedicated SQS queues and load-aware routing, running only when production queues were idle and reducing backfill time from 1–2 weeks to 1–2 days.",
      "API Proxy Service: Built proxy REST APIs for AMC that let clients submit custom SQL queries, check status, and download results, removing engineering dependency for ad hoc data requests and saving 10+ engineering hours weekly.",
    ],
  },
];

export const PROJECTS = [
  {
    num: "01",
    featured: false,
    title: "SEC 10-K Analyst RAG",
    desc: "Built a RAG system over SEC 10-K filings with hybrid retrieval, LLM reranking, and cited answers. Achieved 0.96 recall, 0.98 precision, 1.00 faithfulness, and 0.96 answer relevance, validated using 40+ DeepEval test cases.",
    tech: ["Python", "FastAPI", "ChromaDB", "MySQL", "DeepEval"],
    link: "https://github.com/Rohan-Kegade/sec-filings-analyst-rag",
  },
  {
    num: "02",
    featured: false,
    title: "EV Trip Planning Agent",
    desc: "Built an AI agent that plans EV road trips with charging stops, estimated durations, and Google Maps routes. Implemented a stateful LangGraph workflow with human-in-the-loop trip editing and conversation resumption.",
    tech: ["Python", "LangGraph", "LangChain", "FastAPI", "MySQL"],
    link: "https://github.com/Rohan-Kegade/ev-trip-planning-agent",
  },
  {
    num: "03",
    featured: false,
    title: "Car Brochure Comparison Assistant RAG",
    desc: "Built a RAG assistant for comparing cars from brochures, with metadata filtering, page-level citations, and streamed responses. Benchmarked six PDF parsers and chose pdfplumber (0.98 score, ∼50× faster than Docling), validating each stage with DeepEval.",
    tech: ["Python", "LangChain", "Qdrant", "pdfplumber", "DeepEval", "FastAPI"],
    link: "https://github.com/Rohan-Kegade/auto-brochure-rag",
  },
  {
    num: "04",
    featured: false,
    title: "AI Product Comparison Assistant",
    desc: "Built a conversational AI assistant that compares up to 5 Amazon products using live data scraped with headless Playwright. Added guardrails against off-topic queries and prompt injection, with SSE streaming and chat history in MySQL.",
    tech: ["LLM APIs", "Playwright", "Node.js", "Express.js", "MySQL", "SSE"],
    link: "https://github.com/Rohan-Kegade/ai-product-assistant",
  },
];

export const EDUCATION = [
  {
    year: "2022 – 2023",
    degree: "PG Diploma in Advanced Computing (PG-DAC)",
    institution: "CDAC Mumbai",
    grade: "Grade: A",
  },
  {
    year: "2016 – 2019",
    degree: "Bachelor of Engineering",
    institution: "Finolex Academy of Management & Technology, Ratnagiri",
    grade: "CGPA: 8.1/10",
  },
];

export const CONTACT = {
  linkedin: "https://www.linkedin.com/in/rohan-kegade",
  github: "https://github.com/Rohan-Kegade",
};
