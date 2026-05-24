import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "clip-chamfer bg-mint px-5 py-3 text-[#10131b] shadow-mint hover:-translate-y-0.5 hover:bg-[#42efaa]",
        secondary:
          "clip-chamfer bg-ink px-5 py-3 text-paper shadow-[0_14px_30px_rgba(57,56,77,.18)] hover:-translate-y-0.5 hover:bg-[#302f43]",
        dark:
          "clip-chamfer border border-ink/20 bg-white px-5 py-3 text-ink hover:-translate-y-0.5 hover:bg-[#f0f2ef]",
        ghost: "rounded-md px-3 py-2 text-ink/70 hover:bg-ink/5 hover:text-ink",
        icon:
          "h-10 w-10 rounded-md border border-ink/10 bg-white text-ink/80 hover:border-mint/60 hover:bg-mint/10 hover:text-ink"
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-11",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          "after:absolute after:inset-0 after:-translate-x-full after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:transition-transform after:duration-700 hover:after:translate-x-full"
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
