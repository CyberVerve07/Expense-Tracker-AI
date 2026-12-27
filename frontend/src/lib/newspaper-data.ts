export type NewsCategory =
  | "AI & ML"
  | "Frontend"
  | "Backend & Java"
  | "DevOps & Cloud"
  | "Architecture";

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: NewsCategory;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export const INITIAL_NEWSPAPER_ARTICLES: NewsArticle[] = [
  {
    id: "devnews-2027-01",
    title: "Multi-Agent Workflows Become the Standard Pattern for 2027 Production Apps",
    summary:
      "Engineering teams are moving beyond single-prompt wrappers to specialized tool-using agents with deterministic guardrails and shared state.",
    content:
      "In 2027, production AI systems are architected like distributed microservices rather than monolithic chat prompts. Teams pair fast routing models with specialized coding, retrieval, and verification agents.\n\nKey takeaways for developers:\n1. Keep tool schemas strict and typed.\n2. Isolate long-running tasks behind asynchronous queues or reactive webhooks.\n3. Log every tool call and state transition so debugging an agent feels like inspecting a distributed trace.",
    category: "AI & ML",
    author: "Editorial AI Desk",
    date: "2027-01-01",
    readTime: "4 min read",
    tags: ["AI Agents", "Genkit", "LLMs"],
    featured: true,
  },
  {
    id: "devnews-2027-02",
    title: "Spring Boot 3.4 + Stateless OAuth2 JWT: Zero-Session Auth Blueprint",
    summary:
      "How Java teams combine Spring Security OAuth2 clients with short-lived HS256 JWTs for fast Next.js frontends.",
    content:
      "Modern full-stack Java architectures decouple authentication into a lightweight Spring Boot auth-service. Users can sign in with email/password or OAuth2 providers like Google and GitHub, receive a signed JWT, and validate every request without server-side sticky sessions.\n\nThis keeps horizontal scaling effortless across Docker and Kubernetes clusters.",
    category: "Backend & Java",
    author: "Java Architecture Desk",
    date: "2027-01-02",
    readTime: "5 min read",
    tags: ["Spring Boot", "OAuth2", "JWT"],
  },
  {
    id: "devnews-2027-03",
    title: "Atomic Design & 60-30-10 Color Discipline in Next.js 15",
    summary:
      "Why disciplined design tokens, tabular numbers, and composable Atoms/Molecules/Organisms beat heavy visual effects.",
    content:
      "Great developer tools feel calm and fast. By separating Atoms (badges, surfaces), Molecules (telemetry cards, feature tiles), Organisms (headers, analysis suites), and Templates (page shells), frontend teams ship new features without duplicating layout code.\n\nPairing 60% neutral canvas, 30% crisp elevated cards, and 10% primary accent keeps complex dashboards readable all day.",
    category: "Frontend",
    author: "UI Craft Weekly",
    date: "2027-01-03",
    readTime: "3 min read",
    tags: ["Atomic Design", "Next.js 15", "Tailwind"],
  },
  {
    id: "devnews-2027-04",
    title: "Standalone Next.js Docker Builds: Cutting Container Size by 70%",
    summary:
      "Using output: 'standalone' and multi-stage Alpine images to deploy full-stack web apps in seconds.",
    content:
      "Instead of shipping the entire node_modules tree into production, Next.js standalone tracing bundles only the exact files required by server.js. Combined with a non-root Alpine runner stage, cold-starts drop dramatically and security surface shrinks.",
    category: "DevOps & Cloud",
    author: "Cloud & Infra Desk",
    date: "2027-01-04",
    readTime: "3 min read",
    tags: ["Docker", "Next.js", "Containers"],
  },
];
