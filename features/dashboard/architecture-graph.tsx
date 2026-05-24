"use client";

import "@xyflow/react/dist/style.css";
import { Background, Controls, MarkerType, ReactFlow, type Edge, type Node } from "@xyflow/react";
import type { RepositoryAnalysis } from "@/types/analysis";

const kindColor = { app: "#22D3EE", component: "#6EE7B7", api: "#A855F7", database: "#F472B6", auth: "#E7FF72", ai: "#22D3EE", infra: "#6EE7B7" };
const graphPositions = [{ x: 120, y: 260 }, { x: 390, y: 80 }, { x: 410, y: 310 }, { x: 690, y: 280 }, { x: 685, y: 92 }, { x: 950, y: 162 }, { x: 950, y: 400 }];

export function ArchitectureGraph({ analysis }: { analysis: RepositoryAnalysis }) {
  const nodes: Node[] = analysis.nodes.map((node, index) => ({
    id: node.id,
    position: graphPositions[index] ?? { x: index * 120, y: index * 80 },
    data: { label: <div><div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/52">{node.kind}</div><div className="mt-1 text-sm font-semibold text-ink">{node.label}</div>{node.score ? <div className="mt-2 text-xs text-mint">{node.score}% health</div> : null}</div> },
    style: { width: 178, borderRadius: 8, border: `1px solid ${kindColor[node.kind]}77`, background: "rgba(247,248,246,.96)", boxShadow: `0 16px 34px ${kindColor[node.kind]}18`, color: "#3B3A50", padding: 12 }
  }));
  const edges: Edge[] = analysis.edges.map((edge) => ({ id: edge.id, source: edge.source, target: edge.target, label: edge.label, animated: true, markerEnd: { type: MarkerType.ArrowClosed, color: "#22D3EE" }, style: { stroke: "#22D3EE", strokeOpacity: 0.65 } }));
  return <div className="h-[680px] overflow-hidden rounded-lg border border-ink/14 bg-[#f7f8f6] plus-surface"><ReactFlow nodes={nodes} edges={edges} fitView proOptions={{ hideAttribution: true }}><Background color="rgba(60,59,80,.16)" gap={32} /><Controls className="!border-ink/14 !bg-white/90 !text-ink" /></ReactFlow></div>;
}
