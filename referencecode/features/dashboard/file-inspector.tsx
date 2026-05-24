"use client";

import { useState } from "react";
import { FileCode2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const files = [
  {
    path: "app/api/chat/route.ts",
    summary:
      "Handles repo-aware assistant questions. It validates input, selects the AI provider layer, attaches analysis context, and returns a concise architecture answer.",
    dependencies: ["server/ai/providers.ts", "server/repo/mock-analysis.ts", "zod"],
    improvement: "Persist chat messages and attach source-file citations to each answer."
  },
  {
    path: "server/repo/analyzer.ts",
    summary:
      "Runs the repository analysis pipeline. It parses source files, detects stack signals, normalizes readiness scores, and produces an analysis snapshot.",
    dependencies: ["server/repo/parser.ts", "utils/score.ts", "types/analysis.ts"],
    improvement: "Move expensive analysis into a queue-backed worker before importing very large monorepos."
  },
  {
    path: "prisma/schema.prisma",
    summary:
      "Defines authentication tables, workspaces, projects, analysis runs, repo files, invitations, and repo chat messages for PostgreSQL.",
    dependencies: ["Neon PostgreSQL", "Better Auth", "Prisma Client"],
    improvement: "Add query indexes for project chat history and analysis timeline filtering."
  }
];

export function FileInspector() {
  const [selectedPath, setSelectedPath] = useState(files[0].path);
  const selected = files.find((file) => file.path === selectedPath) ?? files[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      <div className="rounded-lg border border-white/10 bg-white/[0.045] p-4">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-cyan">Explain this file</p>
        <div className="space-y-2">
          {files.map((file) => (
            <button
              key={file.path}
              type="button"
              onClick={() => setSelectedPath(file.path)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md border px-3 py-3 text-left text-sm transition",
                selectedPath === file.path
                  ? "border-mint/40 bg-mint/10 text-white"
                  : "border-white/10 bg-void/62 text-ink/58 hover:border-cyan/35 hover:text-white"
              )}
            >
              <FileCode2 className="h-4 w-4 text-cyan" />
              <span className="break-all font-mono text-xs">{file.path}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint/10 text-mint">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-white">{selected.path}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/42">AI file explanation</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-md border border-white/10 bg-void/62 p-4 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">What it does</p>
            <p className="mt-3 text-sm leading-7 text-ink/66">{selected.summary}</p>
          </div>
          <div className="rounded-md border border-white/10 bg-void/62 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mint">Dependencies</p>
            <ul className="mt-3 space-y-2">
              {selected.dependencies.map((dependency) => (
                <li key={dependency} className="break-all font-mono text-xs text-ink/58">
                  {dependency}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-4 rounded-md border border-pink/20 bg-pink/8 p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-pink">Improvement</p>
          <p className="mt-2 text-sm leading-6 text-ink/68">{selected.improvement}</p>
        </div>
      </div>
    </div>
  );
}
