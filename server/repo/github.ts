import { z } from "zod";

const githubImportSchema = z.object({
  repositoryUrl: z.string().url(),
  branch: z.string().optional().default("main")
});

export type GitHubImportRequest = z.infer<typeof githubImportSchema>;

export function parseGitHubImportRequest(input: unknown) {
  return githubImportSchema.parse(input);
}

export function extractGitHubOwnerRepo(repositoryUrl: string) {
  const url = new URL(repositoryUrl);
  const [owner, repoWithSuffix] = url.pathname.replace(/^\/+/, "").split("/");
  const repo = repoWithSuffix?.replace(/\.git$/, "");

  if (!owner || !repo) {
    throw new Error("Expected a GitHub repository URL like https://github.com/acme/project");
  }

  return { owner, repo };
}

export async function fetchGitHubRepositoryTree({ repositoryUrl, branch }: GitHubImportRequest) {
  const { owner, repo } = extractGitHubOwnerRepo(repositoryUrl);

  if (!process.env.GITHUB_TOKEN) {
    return {
      owner,
      repo,
      branch,
      files: [
        { path: "app/page.tsx", content: "export default function Page() { return <main /> }" },
        { path: "prisma/schema.prisma", content: "model User { id String @id }" },
        { path: "server/repo/analyzer.ts", content: "export async function analyzeRepository() {}" }
      ]
    };
  }

  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json"
      },
      next: { revalidate: 60 }
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub import failed with ${response.status}`);
  }

  const tree = (await response.json()) as {
    tree: Array<{ path: string; type: string; size?: number; url?: string }>;
  };

  const sourceFiles = tree.tree
    .filter((entry) => entry.type === "blob" && entry.size && entry.size < 80_000)
    .filter((entry) => /\.(ts|tsx|js|jsx|py|go|rs|java|prisma|sql|css)$/.test(entry.path))
    .slice(0, 80);

  const files = await Promise.all(
    sourceFiles.map(async (entry) => {
      const raw = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${entry.path}`, {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
        },
        next: { revalidate: 60 }
      });

      return {
        path: entry.path,
        content: raw.ok ? await raw.text() : ""
      };
    })
  );

  return { owner, repo, branch, files };
}
