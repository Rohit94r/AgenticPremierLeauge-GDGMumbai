"use client";

import dynamic from "next/dynamic";

const OverviewCharts = dynamic(() => import("@/features/dashboard/overview-charts").then((mod) => mod.OverviewCharts), {
  ssr: false,
  loading: () => <div className="grid gap-5 lg:grid-cols-2"><div className="h-80 rounded-lg border border-ink/14 bg-[#f7f8f6]" /><div className="h-80 rounded-lg border border-ink/14 bg-[#f7f8f6]" /></div>
});

export function OverviewChartsLoader() {
  return <OverviewCharts />;
}
