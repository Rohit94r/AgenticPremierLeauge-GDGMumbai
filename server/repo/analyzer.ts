import type { RepositoryAnalysis } from "@/types/analysis";
import { normalizeScore } from "@/utils/score";
import { demoAnalysis } from "@/server/repo/mock-analysis";
import { parseFile, type ParsedFile } from "@/server/repo/parser";

export type AnalyzeRepositoryInput = {
  name?: string;
  repositoryUrl?: string;
  files?: Array<{ path: string; content: string }>;
};

export async function analyzeRepository(input: AnalyzeRepositoryInput): Promise<RepositoryAnalysis> {
  const parsedFiles = input.files?.map((file) => parseFile(file.path, file.content)) ?? [];
  const frameworkSignals = detectFrameworks(parsedFiles);
  const issueCount = parsedFiles.length ? Math.min(6, Math.max(1, Math.round(parsedFiles.length / 12))) : 4;
  const lineCount = input.files?.reduce((total, file) => total + file.content.split("\n").length, 0) ?? demoAnalysis.lines;

  return {
    ...demoAnalysis,
    id: `analysis_${Date.now()}`,
    repositoryName: input.name || input.repositoryUrl?.split("/").slice(-1)[0]?.replace(".git", "") || demoAnalysis.repositoryName,
    files: parsedFiles.length || demoAnalysis.files,
    lines: lineCount,
    frameworks: frameworkSignals.length ? frameworkSignals : demoAnalysis.frameworks,
    scores: demoAnalysis.scores.map((score, index) => ({
      ...score,
      value: normalizeScore(score.value - issueCount + index)
    }))
  };
}

function detectFrameworks(files: ParsedFile[]) {
  const paths = files.map((file) => file.path.toLowerCase()).join("\n");
  const signals = [
    { needle: "next.config", name: "Next.js", category: "frontend" as const },
    { needle: "app/", name: "App Router", category: "frontend" as const },
    { needle: "prisma/schema.prisma", name: "Prisma", category: "database" as const },
    { needle: "tailwind.config", name: "Tailwind CSS", category: "frontend" as const },
    { needle: "server/", name: "Node Server Modules", category: "backend" as const },
    { needle: "openai", name: "OpenAI", category: "ai" as const },
    { needle: "better-auth", name: "Better Auth", category: "auth" as const }
  ];

  return signals
    .filter((signal) => paths.includes(signal.needle))
    .map((signal, index) => ({
      name: signal.name,
      category: signal.category,
      confidence: 98 - index * 4
    }));
}
