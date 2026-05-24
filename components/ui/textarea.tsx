import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-28 w-full resize-none rounded-md border border-white/12 bg-white/[0.06] px-3 py-3 text-sm text-white outline-none transition placeholder:text-ink/36 focus:border-cyan/50 focus:ring-2 focus:ring-cyan/15",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
