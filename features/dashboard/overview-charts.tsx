"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const scoreHistory = [{ week: "W1", score: 68 }, { week: "W2", score: 71 }, { week: "W3", score: 74 }, { week: "W4", score: 80 }, { week: "W5", score: 82 }, { week: "W6", score: 84 }];
const debtByArea = [{ area: "API", issues: 8 }, { area: "UI", issues: 6 }, { area: "DB", issues: 4 }, { area: "Auth", issues: 3 }, { area: "AI", issues: 5 }];

export function OverviewCharts() {
  const tooltipStyle = {
    background: "#ffffff",
    border: "1px solid rgba(60,59,80,.16)",
    borderRadius: 8,
    color: "#3B3A50",
    boxShadow: "0 16px 40px rgba(57,56,77,.12)"
  };
  const gridStroke = "rgba(60,59,80,.12)";
  const axisStroke = "rgba(60,59,80,.48)";

  return <div className="grid gap-5 lg:grid-cols-2"><div className="rounded-lg border border-ink/14 bg-[#f7f8f6] p-5"><p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Readiness trend</p><div className="mt-5 h-72 min-h-72"><ResponsiveContainer width="100%" height="100%"><AreaChart data={scoreHistory}><defs><linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2DE29D" stopOpacity={0.48} /><stop offset="95%" stopColor="#2DE29D" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke={gridStroke} vertical={false} /><XAxis dataKey="week" stroke={axisStroke} tickLine={false} axisLine={false} /><YAxis stroke={axisStroke} tickLine={false} axisLine={false} domain={[60, 100]} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="score" stroke="#2DE29D" strokeWidth={2} fill="url(#scoreFill)" /></AreaChart></ResponsiveContainer></div></div><div className="rounded-lg border border-ink/14 bg-[#f7f8f6] p-5"><p className="font-mono text-xs uppercase tracking-[0.18em] text-pink">Debt by area</p><div className="mt-5 h-72 min-h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={debtByArea}><CartesianGrid stroke={gridStroke} vertical={false} /><XAxis dataKey="area" stroke={axisStroke} tickLine={false} axisLine={false} /><YAxis stroke={axisStroke} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: "rgba(60,59,80,.05)" }} contentStyle={tooltipStyle} /><Bar dataKey="issues" fill="#F472B6" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></div></div>;
}
