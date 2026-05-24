import { NextResponse } from "next/server";
import { z } from "zod";
import { analyzeRepository } from "@/server/repo/analyzer";

const analyzeSchema = z.object({
  name: z.string().optional(),
  repositoryUrl: z.string().url().optional(),
  files: z
    .array(
      z.object({
        path: z.string(),
        content: z.string()
      })
    )
    .optional()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = analyzeSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const analysis = await analyzeRepository(parsed.data);
  return NextResponse.json({ analysis });
}
