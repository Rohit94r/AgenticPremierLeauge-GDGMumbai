"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  BrainCircuit,
  GitBranch,
  LayoutDashboard,
  LockKeyhole,
  MessageSquareText,
  Settings,
  ShieldAlert,
  Users,
  Workflow
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Architecture", href: "/dashboard/architecture", icon: Workflow },
  { label: "Technical Debt", href: "/dashboard/technical-debt", icon: ShieldAlert },
  { label: "AI Suggestions", href: "/dashboard/ai-suggestions", icon: BrainCircuit },
  { label: "Repo Chat", href: "/dashboard/repo-chat", icon: MessageSquareText },
  { label: "Security", href: "/dashboard/security", icon: LockKeyhole },
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-void text-ink">
      <div className="fixed inset-0 grid-surface opacity-25" />
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-[#080B12]/92 p-4 backdrop-blur-xl lg:block">
        <div className="flex h-full flex-col">
          <Logo />
          <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint/12 text-mint">
                <GitBranch className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">neon-commerce-ai</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/42">main branch</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-md bg-void/70 px-3 py-2">
              <span className="text-xs text-ink/54">Production readiness</span>
              <span className="font-mono text-sm text-mint">84%</span>
            </div>
          </div>

          <nav className="mt-6 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-3 text-sm text-ink/58 transition hover:bg-white/[0.07] hover:text-white",
                    isActive && "bg-mint/10 text-white shadow-[inset_2px_0_0_#6EE7B7]"
                  )}
                >
                  <item.icon className={cn("h-4 w-4", isActive ? "text-mint" : "text-cyan/62")} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-lg border border-cyan/20 bg-cyan/8 p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
              <Bot className="h-4 w-4" />
              AI Architect online
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/58">
              Repo context indexed across auth, data models, APIs, components, and generated code.
            </p>
          </div>
        </div>
      </aside>

      <div className="relative z-10 lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-void/78 backdrop-blur-xl lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Logo compact />
            <Button variant="secondary" size="sm" asChild>
              <Link href="/dashboard/repo-chat">Ask AI</Link>
            </Button>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </div>
    </div>
  );
}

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
