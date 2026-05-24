import { Activity, Cpu, FileCode2, Network } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ArchitectureGraph } from "@/features/dashboard/architecture-graph";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";
import { FileInspector } from "@/features/dashboard/file-inspector";
import { demoAnalysis } from "@/server/repo/mock-analysis";

export default function ArchitecturePage() {
  return (
    <>
      <DashboardHeader
        eyebrow="Architecture"
        title="Interactive code graph"
        description="Explore how files, APIs, auth, database, AI providers, and infrastructure relate across the repository."
        action={<Badge className="border-cyan/30 bg-cyan/8 text-cyan">React Flow graph</Badge>}
      />

      <div className="grid gap-5 md:grid-cols-3">
        <MetricTile label="Graph nodes" value={`${demoAnalysis.nodes.length}`} detail="Primary system domains in the current snapshot." icon={Network} />
        <MetricTile label="Relations" value={`${demoAnalysis.edges.length}`} detail="Dependency edges discovered from imports and runtime boundaries." icon={Activity} tone="mint" />
        <MetricTile label="Hotspots" value="3" detail="Areas where fan-out or ownership risk should be reduced." icon={Cpu} tone="pink" />
      </div>

      <div className="mt-5">
        <ArchitectureGraph analysis={demoAnalysis} />
      </div>

      <div className="mt-5">
        <FileInspector />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {demoAnalysis.nodes.map((node) => (
          <div key={node.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint/10 text-mint">
                <FileCode2 className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">{node.label}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/42">{node.kind}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/58">
              {node.score
                ? `${node.score}% health. ExplainMyCode recommends keeping this boundary explicit and source-owned.`
                : "Included in the current analysis graph."}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
