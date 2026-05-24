import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-md border border-ink/14 bg-white/90 px-3 text-sm text-ink outline-none transition placeholder:text-ink/36 focus:border-mint/50 focus:ring-2 focus:ring-mint/20",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
