import { cn } from "@/lib/utils";

export function DashboardHeader({
  eyebrow,
  title,
  description,
  action
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/58">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function MetricTile({
  label,
  value,
  detail,
  icon: Icon,
  tone = "cyan"
}: {
  label: string;
  value: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: "cyan" | "mint" | "pink" | "violet";
}) {
  const toneClass = {
    cyan: "text-cyan bg-cyan/10",
    mint: "text-mint bg-mint/10",
    pink: "text-pink bg-pink/10",
    violet: "text-violet bg-violet/10"
  }[tone];

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/42">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white">{value}</p>
        </div>
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-md", toneClass)}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-ink/56">{detail}</p>
    </div>
  );
}
