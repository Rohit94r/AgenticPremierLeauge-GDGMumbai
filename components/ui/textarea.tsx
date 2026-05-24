import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-28 w-full resize-none rounded-md border border-ink/14 bg-white/90 px-3 py-3 text-sm text-ink outline-none transition placeholder:text-ink/36 focus:border-mint/50 focus:ring-2 focus:ring-mint/20",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
