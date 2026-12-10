import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";
import { Spinner } from "./Spinner";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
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
  "relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium " +
  "transition-[background-color,border-color,color,box-shadow] duration-150 ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg font-semibold shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_1px_2px_rgb(0_0_0/0.4)] " +
    "hover:bg-accent-hover hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),var(--glow-accent)] active:bg-accent-press",
  secondary:
    "bg-raised text-fg border border-line-strong shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] " +
    "hover:bg-hover hover:border-[#3a3a3a] active:bg-[#202020]",
  outline: "border border-line text-muted hover:text-fg hover:border-line-strong hover:bg-surface active:bg-raised",
  ghost: "text-muted hover:text-fg hover:bg-hover active:bg-raised",
  danger:
    "bg-raised text-err border border-[#3a1f21] hover:bg-[#1f1213] hover:border-[#5a2a2d] active:bg-[#2a1416]",
};

const sizes: Record<Size, string> = {
  xs: "h-6 px-2 text-xs",
  sm: "h-7 px-2.5 text-[13px]",
  md: "h-8 px-3.5 text-[13px]",
  lg: "h-10 px-4.5 text-[14px] rounded-lg",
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
      whileTap={isDisabled ? undefined : { scale: 0.965 }}
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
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
