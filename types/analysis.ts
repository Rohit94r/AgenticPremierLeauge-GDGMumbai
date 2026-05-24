export type ScoreKey =
  | "architecture"
  | "security"
  | "scalability"
  | "maintainability"
  | "aiCodeQuality";

export type ScoreCard = {
  key: ScoreKey;
  label: string;
  value: number;
  trend: string;
  detail: string;
};

export type FrameworkSignal = {
  name: string;
  confidence: number;
  category: "frontend" | "backend" | "database" | "infra" | "testing" | "ai" | "auth";
};

export type DebtIssue = {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  area: string;
  file: string;
  description: string;
  fix: string;
};

export type Suggestion = {
  id: string;
  title: string;
  impact: "High" | "Medium" | "Low";
  effort: "S" | "M" | "L";
  summary: string;
  steps: string[];
};

export type GraphNodeKind = "app" | "component" | "api" | "database" | "auth" | "ai" | "infra";

export type ArchitectureNode = {
  id: string;
  label: string;
  kind: GraphNodeKind;
  score?: number;
};

export type ArchitectureEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export type RepositoryAnalysis = {
  id: string;
  repositoryName: string;
  branch: string;
  summary: string;
  files: number;
  lines: number;
  contributors: number;
  complexity: number;
  scores: ScoreCard[];
  frameworks: FrameworkSignal[];
  issues: DebtIssue[];
  suggestions: Suggestion[];
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
};
