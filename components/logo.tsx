import Link from "next/link";
import { Boxes } from "lucide-react";
import { cn } from "@/lib/utils";

type LogoProps = {
  compact?: boolean;
  className?: string;
};

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="ExplainMyCode AI home">
      <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden text-ink">
        <Boxes className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" />
      </span>
      {!compact ? (
        <span className="leading-none">
          <span className="block text-sm font-semibold tracking-[-0.01em] text-ink">ExplainMyCode</span>
          <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.24em] text-ink/55">AI Architect</span>
        </span>
      ) : null}
    </Link>
  );
}
