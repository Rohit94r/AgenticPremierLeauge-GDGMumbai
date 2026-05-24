"use client";

import { useState, useTransition } from "react";
import { FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReadmeGenerator() {
  const [readme, setReadme] = useState("");
  const [isPending, startTransition] = useTransition();

  function generate() {
    startTransition(async () => {
      const response = await fetch("/api/readme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectName: "neon-commerce-ai" })
      });
      const data = (await response.json()) as { readme?: string };
      setReadme(data.readme ?? "");
    });
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-cyan/10 text-cyan">
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-white">AI README Generator</p>
            <p className="text-sm text-ink/52">Generate onboarding and architecture docs from the latest analysis.</p>
          </div>
        </div>
        <Button type="button" onClick={generate} disabled={isPending}>
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Generate README
        </Button>
      </div>
      {readme ? (
        <pre className="mt-5 max-h-96 overflow-auto rounded-md border border-white/10 bg-void/72 p-4 text-xs leading-6 text-ink/68">
          {readme}
        </pre>
      ) : null}
    </div>
  );
}
