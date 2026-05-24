import { Code2, Database, FileCode2, Gauge, GitBranch, Layers3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";
import { OverviewChartsLoader } from "@/features/dashboard/overview-charts-loader";
import { RepositoryImportForm } from "@/features/dashboard/repository-import-form";
import { ScoreCard } from "@/features/dashboard/score-card";
import { demoAnalysis } from "@/server/repo/mock-analysis";
import { averageScore } from "@/utils/score";
import { formatCompactNumber } from "@/lib/utils";

export default function DashboardOverviewPage() {
  const productionScore = averageScore(demoAnalysis.scores);

  return (
    <>
      <DashboardHeader
        eyebrow="Overview"
        title="Repository intelligence dashboard"
        description="A production readiness control room for architecture, security, scalability, maintainability, and AI-generated code quality."
        action={<Button variant="secondary">Export report</Button>}
      />

      <div className="mb-6">
        <RepositoryImportForm />
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Production score"
          value={`${productionScore}%`}
          detail="Weighted across five architecture and delivery dimensions."
          icon={Gauge}
          tone="mint"
        />
        <MetricTile
          label="Repository size"
          value={formatCompactNumber(demoAnalysis.files)}
          detail={`${formatCompactNumber(demoAnalysis.lines)} lines indexed on branch ${demoAnalysis.branch}.`}
          icon={FileCode2}
          tone="cyan"
        />
        <MetricTile
          label="Complexity"
          value={`${demoAnalysis.complexity}/100`}
          detail="Measured from graph depth, dependency fan-out, and shared module pressure."
          icon={Layers3}
          tone="violet"
        />
        <MetricTile
          label="Technical debt"
          value={`${demoAnalysis.issues.length}`}
          detail="Prioritized risks detected across API, UI, auth, database, and performance."
          icon={Code2}
          tone="pink"
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-5">
        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5 xl:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Repository summary</p>
          <p className="mt-4 text-base leading-8 text-ink/72">{demoAnalysis.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {demoAnalysis.frameworks.map((framework) => (
              <div key={framework.name} className="rounded-md border border-white/10 bg-void/64 p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-white">{framework.name}</span>
                  <span className="font-mono text-xs text-mint">{framework.confidence}%</span>
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/38">{framework.category}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5 xl:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Detected stack</p>
          <div className="mt-6 space-y-4">
            {[
              ["Frontend", "Next.js App Router, Tailwind, shadcn/ui", GitBranch],
              ["Backend", "Route handlers, server actions, Node services", Code2],
              ["Database", "PostgreSQL on Neon through Prisma ORM", Database]
            ].map(([label, value, Icon]) => (
              <div key={label as string} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{label as string}</p>
                  <p className="mt-1 text-sm leading-6 text-ink/56">{value as string}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-5">
        {demoAnalysis.scores.map((score) => (
          <ScoreCard key={score.key} score={score} />
        ))}
      </div>

      <div className="mt-5">
        <OverviewChartsLoader />
      </div>
    </>
  );
}
