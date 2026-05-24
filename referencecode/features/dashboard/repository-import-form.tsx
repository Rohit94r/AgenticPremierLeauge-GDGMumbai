"use client";

import { ChangeEvent, useActionState, useState, useTransition } from "react";
import { Loader2, UploadCloud } from "lucide-react";
import { importRepositoryAction, type ImportRepositoryActionState } from "@/actions/repository";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: ImportRepositoryActionState = {
  ok: false,
  message: ""
};

export function RepositoryImportForm() {
  const [state, formAction, isPending] = useActionState(importRepositoryAction, initialState);
  const [zipMessage, setZipMessage] = useState("");
  const [isUploading, startUploadTransition] = useTransition();

  function uploadZip(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setZipMessage("");

    startUploadTransition(async () => {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });
      const data = (await response.json()) as { analysis?: { repositoryName: string; files: number }; error?: string };
      setZipMessage(
        data.analysis
          ? `${data.analysis.repositoryName} analyzed with ${data.analysis.files.toLocaleString()} source files.`
          : data.error ?? "ZIP upload failed."
      );
    });
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint/10 text-mint">
          <UploadCloud className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">Analyze a repository</p>
          <p className="text-xs text-ink/48">GitHub import runs with mock data until GITHUB_TOKEN is configured.</p>
        </div>
      </div>
      <form action={formAction}>
        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_120px_auto]">
          <Input name="repositoryUrl" placeholder="https://github.com/acme/product" required />
          <Input name="branch" placeholder="main" defaultValue="main" />
          <Button type="submit" disabled={isPending}>
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Analyze
          </Button>
        </div>
      </form>
      <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/52">Or upload a repository ZIP archive for the same analysis pipeline.</p>
        <label className="clip-chamfer inline-flex cursor-pointer items-center justify-center gap-2 bg-white/8 px-4 py-3 text-sm font-medium text-ink transition hover:bg-cyan/10 hover:text-white">
          {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
          Upload ZIP
          <input type="file" accept=".zip" className="sr-only" onChange={uploadZip} />
        </label>
      </div>
      {state.message ? <p className={state.ok ? "mt-3 text-sm text-mint" : "mt-3 text-sm text-pink"}>{state.message}</p> : null}
      {zipMessage ? <p className="mt-3 text-sm text-cyan">{zipMessage}</p> : null}
    </div>
  );
}
