import { KeyRound, LockKeyhole, ShieldCheck, Siren } from "lucide-react";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";

const checks = [
  ["OAuth callback validation", "Passing", "GitHub and Google providers use Better Auth callbacks."],
  ["Workspace authorization", "Needs policy helper", "Route-level checks should be centralized."],
  ["API rate limiting", "Action required", "Three analysis endpoints need abuse protection before launch."],
  ["Webhook signature verification", "Action required", "GitHub import and future PR checks must verify signatures."],
  ["Secrets exposure scan", "Passing", "No obvious committed provider secrets in indexed files."]
];

export default function SecurityPage() {
  return (
    <>
      <DashboardHeader
        eyebrow="Security"
        title="Security posture review"
        description="Analyze authentication, authorization, secrets, webhooks, rate limits, and high-risk API surfaces."
      />

      <div className="grid gap-5 md:grid-cols-4">
        <MetricTile label="Security score" value="82%" detail="Strong auth foundation with API hardening left." icon={ShieldCheck} tone="mint" />
        <MetricTile label="Open risks" value="3" detail="Rate limits, webhook signatures, and shared policies." icon={Siren} tone="pink" />
        <MetricTile label="Auth providers" value="2" detail="GitHub OAuth and Google OAuth configured through Better Auth." icon={KeyRound} />
        <MetricTile label="Protected areas" value="9" detail="Workspace resources scoped by membership role." icon={LockKeyhole} tone="violet" />
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-white/[0.045]">
        {checks.map(([label, status, detail]) => (
          <div key={label} className="grid gap-3 border-b border-white/10 p-5 last:border-b-0 md:grid-cols-[1fr_180px_1.4fr]">
            <p className="font-medium text-white">{label}</p>
            <p className={status === "Passing" ? "font-mono text-xs uppercase tracking-[0.16em] text-mint" : "font-mono text-xs uppercase tracking-[0.16em] text-pink"}>
              {status}
            </p>
            <p className="text-sm leading-6 text-ink/58">{detail}</p>
          </div>
        ))}
      </div>
    </>
  );
}
