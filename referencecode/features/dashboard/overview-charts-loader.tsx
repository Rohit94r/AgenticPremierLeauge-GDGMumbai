"use client";

import dynamic from "next/dynamic";

const OverviewCharts = dynamic(() => import("@/features/dashboard/overview-charts").then((mod) => mod.OverviewCharts), {
  ssr: false,
  loading: () => (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="h-80 rounded-lg border border-white/10 bg-white/[0.045]" />
      <div className="h-80 rounded-lg border border-white/10 bg-white/[0.045]" />
    </div>
  )
});

export function OverviewChartsLoader() {
  return <OverviewCharts />;
}
