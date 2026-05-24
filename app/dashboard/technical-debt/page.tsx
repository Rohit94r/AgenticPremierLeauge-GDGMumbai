import { AlertTriangle, Copy, FileWarning, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";
import { demoAnalysis } from "@/server/repo/mock-analysis";
import { cn } from "@/lib/utils";

const severityClass = {
  critical: "border-pink/35 bg-pink/10 text-pink",
  high: "border-limepulse/35 bg-limepulse/10 text-limepulse",
  medium: "border-cyan/30 bg-cyan/10 text-cyan",
  low: "border-mint/30 bg-mint/10 text-mint"
};

export default function TechnicalDebtPage() {
  return (
    <>
      <DashboardHeader
        eyebrow="Technical debt"
        title="Prioritized engineering risks"
        description="ExplainMyCode detects duplicated logic, oversized components, bad patterns, repeated APIs, and separation-of-concerns issues."
        action={<Badge className="border-pink/30 bg-pink/8 text-pink">4 issues found</Badge>}
      />

      <div className="grid gap-5 md:grid-cols-3">
        <MetricTile label="Duplicated logic" value="5" detail="Repeated auth and repository policy checks." icon={Copy} tone="pink" />
        <MetricTile label="Oversized modules" value="2" detail="Dashboard and import logic should be split." icon={FileWarning} tone="cyan" />
        <MetricTile label="Security warnings" value="3" detail="Rate limits, indexes, and webhook verification." icon={ShieldAlert} tone="violet" />
      </div>

      <div className="mt-5 grid gap-5">
        {demoAnalysis.issues.map((issue) => (
          <article key={issue.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-pink/10 text-pink">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold tracking-[-0.02em] text-white">{issue.title}</h2>
                    <span className={cn("rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em]", severityClass[issue.severity])}>
                      {issue.severity}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-cyan">{issue.file}</p>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/62">{issue.description}</p>
                </div>
              </div>
              <Badge>{issue.area}</Badge>
            </div>
            <div className="mt-5 rounded-md border border-mint/18 bg-mint/8 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mint">Recommended fix</p>
              <p className="mt-2 text-sm leading-6 text-ink/68">{issue.fix}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
