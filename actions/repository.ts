"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { analyzeRepository } from "@/server/repo/analyzer";
import { fetchGitHubRepositoryTree } from "@/server/repo/github";

const importRepositoryActionSchema = z.object({
  repositoryUrl: z.string().url("Enter a valid GitHub repository URL"),
  branch: z.string().min(1).default("main")
});

export type ImportRepositoryActionState = {
  ok: boolean;
  message: string;
  analysisId?: string;
};

export async function importRepositoryAction(
  _previousState: ImportRepositoryActionState,
  formData: FormData
): Promise<ImportRepositoryActionState> {
  const parsed = importRepositoryActionSchema.safeParse({
    repositoryUrl: formData.get("repositoryUrl"),
    branch: formData.get("branch") || "main"
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Repository import failed"
    };
  }

  const tree = await fetchGitHubRepositoryTree(parsed.data);
  const analysis = await analyzeRepository({
    name: tree.repo,
    repositoryUrl: parsed.data.repositoryUrl,
    files: tree.files
  });

  revalidatePath("/dashboard");

  return {
    ok: true,
    message: `${analysis.repositoryName} analyzed with ${analysis.files.toLocaleString()} files in scope.`,
    analysisId: analysis.id
  };
}
