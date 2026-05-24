"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const scoreHistory = [
  { week: "W1", score: 68 },
  { week: "W2", score: 71 },
  { week: "W3", score: 74 },
  { week: "W4", score: 80 },
  { week: "W5", score: 82 },
  { week: "W6", score: 84 }
];

const debtByArea = [
  { area: "API", issues: 8 },
  { area: "UI", issues: 6 },
  { area: "DB", issues: 4 },
  { area: "Auth", issues: 3 },
  { area: "AI", issues: 5 }
];

export function OverviewCharts() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Readiness trend</p>
        <div className="mt-5 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={scoreHistory}>
              <defs>
                <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(232,240,255,.08)" vertical={false} />
              <XAxis dataKey="week" stroke="rgba(232,240,255,.42)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(232,240,255,.42)" tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip
                contentStyle={{
                  background: "#0B0F1A",
                  border: "1px solid rgba(232,240,255,.14)",
                  borderRadius: 8,
                  color: "#E8F0FF"
                }}
              />
              <Area type="monotone" dataKey="score" stroke="#22D3EE" strokeWidth={2} fill="url(#scoreFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-pink">Debt by area</p>
        <div className="mt-5 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={debtByArea}>
              <CartesianGrid stroke="rgba(232,240,255,.08)" vertical={false} />
              <XAxis dataKey="area" stroke="rgba(232,240,255,.42)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(232,240,255,.42)" tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,.04)" }}
                contentStyle={{
                  background: "#0B0F1A",
                  border: "1px solid rgba(232,240,255,.14)",
                  borderRadius: 8,
                  color: "#E8F0FF"
                }}
              />
              <Bar dataKey="issues" fill="#F472B6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
