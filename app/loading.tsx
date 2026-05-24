import { Terminal } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-void text-ink">
      <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-6">
        <div className="absolute inset-x-0 top-0 h-20 animate-scan bg-gradient-to-b from-cyan/0 via-cyan/18 to-cyan/0" />
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint/10 text-mint">
            <Terminal className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Indexing context</p>
            <p className="mt-1 text-sm text-ink/58">Preparing analysis surface...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
