import type { RepositoryAnalysis } from "@/types/analysis";

export const demoAnalysis: RepositoryAnalysis = {
  id: "analysis_demo_production",
  repositoryName: "neon-commerce-ai",
  branch: "main",
  summary:
    "A Next.js commerce workspace with AI checkout assistance, Prisma data access, Stripe billing, and a small event-driven worker layer. ExplainMyCode detected a strong product shell with three scale risks before enterprise rollout.",
  files: 1248,
  lines: 184320,
  contributors: 18,
  complexity: 72,
  scores: [
    {
      key: "architecture",
      label: "Architecture Score",
      value: 88,
      trend: "+12%",
      detail: "Clear app/domain split with one API boundary needing extraction."
    },
    {
      key: "security",
      label: "Security Score",
      value: 82,
      trend: "+7%",
      detail: "OAuth and webhooks are strong; rate limits are missing on three routes."
    },
    {
      key: "scalability",
      label: "Scalability Score",
      value: 79,
      trend: "+15%",
      detail: "Cache strategy is partial; background jobs should own expensive analysis."
    },
    {
      key: "maintainability",
      label: "Maintainability Score",
      value: 91,
      trend: "+9%",
      detail: "Component ownership is readable and shared hooks are well-contained."
    },
    {
      key: "aiCodeQuality",
      label: "AI Code Quality Score",
      value: 76,
      trend: "+21%",
      detail: "Generated code is productive, but naming and repeated guards need cleanup."
    }
  ],
  frameworks: [
    { name: "Next.js App Router", confidence: 98, category: "frontend" },
    { name: "Prisma", confidence: 94, category: "database" },
    { name: "Better Auth", confidence: 86, category: "auth" },
    { name: "Tailwind CSS", confidence: 96, category: "frontend" },
    { name: "OpenAI SDK", confidence: 89, category: "ai" },
    { name: "Vercel", confidence: 82, category: "infra" }
  ],
  issues: [
    {
      id: "debt_api_001",
      title: "Repeated repository authorization checks",
      severity: "high",
      area: "API",
      file: "app/api/repositories/[id]/route.ts",
      description:
        "Five route handlers duplicate workspace membership checks with slight variations, increasing the chance of inconsistent access control.",
      fix: "Move authorization into a shared server policy helper and require every repository route to call it."
    },
    {
      id: "debt_ui_002",
      title: "Oversized dashboard shell component",
      severity: "medium",
      area: "Frontend",
      file: "features/dashboard/dashboard-shell.tsx",
      description:
        "The shell mixes navigation, keyboard state, billing badges, and project switcher behavior in one component.",
      fix: "Extract the project switcher and sidebar command groups into isolated components with typed props."
    },
    {
      id: "debt_db_003",
      title: "Unindexed chat lookup",
      severity: "critical",
      area: "Database",
      file: "prisma/schema.prisma",
      description:
        "Repo chat messages are queried by project and created time, but the table does not have a compound index.",
      fix: "Add @@index([projectId, createdAt]) and backfill retention policy metadata before production."
    },
    {
      id: "debt_render_004",
      title: "Client-only analysis chart bundle",
      severity: "low",
      area: "Performance",
      file: "app/dashboard/overview/page.tsx",
      description:
        "The entire overview page is forced into the client bundle to support charts that could be isolated.",
      fix: "Keep the page server-rendered and move only Recharts widgets into small client components."
    }
  ],
  suggestions: [
    {
      id: "suggest_001",
      title: "Create a repository intelligence service boundary",
      impact: "High",
      effort: "M",
      summary:
        "Move repo import, indexing, AST extraction, and AI summarization behind a single service module with queue-safe contracts.",
      steps: [
        "Introduce server/repo/intelligence-service.ts",
        "Emit analysis events after GitHub or ZIP import",
        "Persist graph snapshots independently from score snapshots"
      ]
    },
    {
      id: "suggest_002",
      title: "Split AI prompts by architectural domain",
      impact: "High",
      effort: "S",
      summary:
        "Run separate prompts for auth, data access, rendering, dependencies, and security so recommendations are more grounded.",
      steps: [
        "Add a domain classifier before summary generation",
        "Use smaller context windows for file-level explanations",
        "Attach source file references to each answer"
      ]
    },
    {
      id: "suggest_003",
      title: "Add production readiness gates to pull requests",
      impact: "Medium",
      effort: "M",
      summary:
        "Turn architecture, security, and AI quality scores into merge checks for risky repository areas.",
      steps: [
        "Define team thresholds per workspace",
        "Generate GitHub check annotations from issues",
        "Create bypass rules for owners and release branches"
      ]
    }
  ],
  nodes: [
    { id: "app", label: "Next.js App", kind: "app", score: 88 },
    { id: "ui", label: "Component System", kind: "component", score: 91 },
    { id: "api", label: "Route Handlers", kind: "api", score: 78 },
    { id: "auth", label: "Better Auth", kind: "auth", score: 84 },
    { id: "db", label: "Postgres + Prisma", kind: "database", score: 86 },
    { id: "ai", label: "AI Providers", kind: "ai", score: 80 },
    { id: "queue", label: "Analysis Worker", kind: "infra", score: 73 }
  ],
  edges: [
    { id: "e1", source: "app", target: "ui", label: "renders" },
    { id: "e2", source: "app", target: "api", label: "calls" },
    { id: "e3", source: "api", target: "auth", label: "guards" },
    { id: "e4", source: "api", target: "db", label: "reads/writes" },
    { id: "e5", source: "api", target: "ai", label: "summarizes" },
    { id: "e6", source: "ai", target: "queue", label: "streams jobs" },
    { id: "e7", source: "queue", target: "db", label: "persists graph" }
  ]
};
