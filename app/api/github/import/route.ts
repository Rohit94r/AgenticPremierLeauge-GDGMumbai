import { NextResponse } from "next/server";
import { analyzeRepository } from "@/server/repo/analyzer";
import { fetchGitHubRepositoryTree, parseGitHubImportRequest } from "@/server/repo/github";

export async function POST(request: Request) {
  try {
    const input = parseGitHubImportRequest(await request.json());
    const tree = await fetchGitHubRepositoryTree(input);
    const analysis = await analyzeRepository({
      name: tree.repo,
      repositoryUrl: input.repositoryUrl,
      files: tree.files
    });

    return NextResponse.json({ analysis });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to import repository" },
      { status: 400 }
    );
  }
}
