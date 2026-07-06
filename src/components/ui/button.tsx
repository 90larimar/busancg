"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "dark" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  dark: "btn-dark",
  ghost: "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-secondary transition-all hover:text-primary",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-full border border-secondary/15 px-7 py-3.5 text-sm font-semibold text-secondary transition-all hover:border-primary hover:text-primary",
};

const sizes: Record<Size, string> = {
  sm: "!px-5 !py-2.5 !text-xs",
  md: "",
  lg: "!px-9 !py-4 !text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, external, children, ...props }, ref) => {
    const classes = cn(variants[variant], sizes[size], className);

    if (href) {
      return (
        <Link
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
