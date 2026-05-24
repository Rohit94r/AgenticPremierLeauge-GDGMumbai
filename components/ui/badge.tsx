import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-ink/14 bg-white/70 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/72",
        className
      )}
      {...props}
    />
  );
}
