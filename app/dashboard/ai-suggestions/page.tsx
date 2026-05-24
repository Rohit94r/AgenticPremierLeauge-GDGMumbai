import { ArrowRight, BrainCircuit, CheckCircle2, GitPullRequest } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";
import { ReadmeGenerator } from "@/features/dashboard/readme-generator";
import { demoAnalysis } from "@/server/repo/mock-analysis";

export default function AiSuggestionsPage() {
  return (
    <>
      <DashboardHeader
        eyebrow="AI suggestions"
        title="Refactor plan generated from repo context"
        description="Recommendations are prioritized by production impact, engineering effort, and the number of affected system boundaries."
        action={<Button variant="secondary">Create GitHub issues</Button>}
      />

      <div className="grid gap-5 md:grid-cols-3">
        <MetricTile label="High impact" value="2" detail="Architecture service boundary and AI domain prompts." icon={BrainCircuit} tone="mint" />
        <MetricTile label="PR candidates" value="7" detail="Suggested as sequenced, reviewable engineering changes." icon={GitPullRequest} />
        <MetricTile label="Estimated effort" value="4d" detail="Smallest production-ready path across the current roadmap." icon={CheckCircle2} tone="violet" />
      </div>

      <div className="mt-5 space-y-5">
        {demoAnalysis.suggestions.map((suggestion, index) => (
          <article key={suggestion.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Suggestion {String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white">{suggestion.title}</h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/64">{suggestion.summary}</p>
                <div className="mt-5 grid gap-3">
                  {suggestion.steps.map((step) => (
                    <div key={step} className="flex items-center gap-3 rounded-md border border-white/10 bg-void/64 px-4 py-3 text-sm text-ink/68">
                      <ArrowRight className="h-4 w-4 text-cyan" />
                      {step}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-md border border-white/10 bg-void/64 p-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-ink/54">Impact</span>
                  <span className="font-mono text-sm text-mint">{suggestion.impact}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 py-3">
                  <span className="text-sm text-ink/54">Effort</span>
                  <span className="font-mono text-sm text-cyan">{suggestion.effort}</span>
                </div>
                <Button className="mt-4 w-full" variant="secondary">
                  Queue refactor
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5">
        <ReadmeGenerator />
      </div>
    </>
  );
}
