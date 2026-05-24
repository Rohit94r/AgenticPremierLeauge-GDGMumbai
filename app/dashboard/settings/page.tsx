import { Bot, Github, KeyRound, ServerCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader
        eyebrow="Settings"
        title="Production configuration"
        description="Configure auth providers, AI providers, repository imports, and deployment environment variables."
        action={<Button variant="secondary">Save changes</Button>}
      />

      <div className="grid gap-5 md:grid-cols-4">
        <MetricTile label="Auth" value="Ready" detail="Better Auth adapters configured for Postgres." icon={KeyRound} tone="mint" />
        <MetricTile label="GitHub" value="OAuth" detail="Repository import and sign-in provider." icon={Github} />
        <MetricTile label="AI" value="3 SDKs" detail="OpenAI, Claude, and Groq provider layer." icon={Bot} tone="violet" />
        <MetricTile label="Deploy" value="Vercel" detail="Route handlers and server actions ready." icon={ServerCog} tone="pink" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {[
          ["Authentication", ["BETTER_AUTH_SECRET", "GITHUB_CLIENT_ID", "GOOGLE_CLIENT_ID"]],
          ["AI Providers", ["OPENAI_API_KEY", "ANTHROPIC_API_KEY", "GROQ_API_KEY"]],
          ["Database", ["DATABASE_URL", "DIRECT_URL", "SHADOW_DATABASE_URL"]],
          ["Repository Import", ["GITHUB_TOKEN", "MAX_REPO_FILES", "ANALYSIS_TIMEOUT_MS"]]
        ].map(([title, vars]) => (
          <div key={title as string} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">{title as string}</p>
            <div className="mt-5 space-y-3">
              {(vars as string[]).map((name) => (
                <Input key={name} placeholder={name} type="password" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
