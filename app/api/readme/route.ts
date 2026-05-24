import { NextResponse } from "next/server";
import { z } from "zod";
import { completeWithAi } from "@/server/ai/providers";
import { demoAnalysis } from "@/server/repo/mock-analysis";

const readmeSchema = z.object({
  projectName: z.string().optional().default(demoAnalysis.repositoryName)
});

export async function POST(request: Request) {
  const parsed = readmeSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const generated = await completeWithAi({
    provider: "mock",
    system:
      "Generate concise architecture onboarding documentation for a developer repository. Use markdown sections and clear technical language.",
    prompt: `Generate README architecture docs for ${parsed.data.projectName} using this analysis: ${JSON.stringify(demoAnalysis)}`
  });

  const readme = `# ${parsed.data.projectName}

## Architecture Overview

${generated}

## Production Readiness

- Architecture: ${demoAnalysis.scores[0].value}
- Security: ${demoAnalysis.scores[1].value}
- Scalability: ${demoAnalysis.scores[2].value}
- Maintainability: ${demoAnalysis.scores[3].value}
- AI Code Quality: ${demoAnalysis.scores[4].value}

## Recommended Next Steps

${demoAnalysis.suggestions.map((suggestion) => `- ${suggestion.title}: ${suggestion.summary}`).join("\n")}
`;

  return NextResponse.json({ readme });
}
