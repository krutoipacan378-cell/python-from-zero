import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";
import { Spinner } from "./Spinner";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline" | "ink" | "onAccent";
type Size = "xs" | "sm" | "md" | "lg";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  kbd?: string;
  children?: ReactNode;
}

const base =
  "relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium " +
  "transition-[background-color,border-color,color,box-shadow,translate] duration-100 ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg font-semibold shadow-[0_var(--key)_0_var(--color-accent-deep),inset_0_1px_0_rgb(255_255_255/0.45)] " +
    "hover:bg-accent-hover active:translate-y-[var(--key)] active:shadow-none active:bg-accent-press",
  secondary:
    "bg-[#2a2a2d] text-fg shadow-[0_var(--key)_0_#121213,inset_0_1px_0_rgb(255_255_255/0.1)] " +
    "hover:bg-[#343438] active:translate-y-[var(--key)] active:shadow-none",
  ink: "bg-accent-fg text-accent shadow-[0_var(--key)_0_#000] font-semibold hover:bg-[#2b2300] active:translate-y-[var(--key)] active:shadow-none",
  onAccent: "text-accent-fg hover:bg-accent-fg/10",
  outline: "border border-line-strong text-muted hover:text-fg hover:border-subtle hover:bg-hover active:bg-raised",
  ghost: "text-muted hover:text-fg hover:bg-hover active:bg-raised",
  danger:
    "bg-raised text-err border border-[#3a1f21] hover:bg-[#1f1213] hover:border-[#5a2a2d] active:bg-[#2a1416]",
};

const sizes: Record<Size, string> = {
  xs: "[--key:1px] h-7 px-2.5 text-xs",
  sm: "[--key:2px] h-8 px-3 text-[13px]",
  md: "[--key:3px] h-10 px-4 text-[14px]",
  lg: "[--key:4px] h-13 px-6 text-[16px] rounded-xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", loading, icon, kbd, className, children, disabled, ...rest },
  ref,
) {
  const isDisabled = disabled || loading;
  return (
    <motion.button
      ref={ref}
      type="button"
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Spinner size={12} /> : icon}
      {children}
      {kbd && (
        <span
          className={cn(
            "ml-1 font-mono text-[10.5px] tracking-tight",
            variant === "primary" ? "text-accent-fg/60" : "text-subtle",
          )}
        >
          {kbd}
        </span>
      )}
    </motion.button>
  );
});
