import { NextResponse } from "next/server";
import { z } from "zod";
import { completeWithAi, type AiProvider } from "@/server/ai/providers";
import { demoAnalysis } from "@/server/repo/mock-analysis";

const chatSchema = z.object({
  message: z.string().min(1),
  provider: z.enum(["openai", "claude", "groq", "mock"]).optional().default("mock")
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = chatSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const answer = await completeWithAi({
    provider: parsed.data.provider as AiProvider,
    system:
      "You are ExplainMyCode AI, a senior software architect. Answer with direct, actionable codebase guidance grounded in repository context.",
    prompt: `Repository context: ${JSON.stringify({
      name: demoAnalysis.repositoryName,
      scores: demoAnalysis.scores,
      issues: demoAnalysis.issues,
      suggestions: demoAnalysis.suggestions
    })}\n\nUser question: ${parsed.data.message}`
  });

  return NextResponse.json({ answer });
}
