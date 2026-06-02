import type { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

const variants = {
  primary: "bg-cyan-300 text-slate-950 shadow-glow hover:bg-cyan-200",
  ghost: "border border-white/10 bg-white/5 text-slate-100 hover:border-cyan-300/50 hover:bg-cyan-300/10",
  danger: "border border-rose-400/30 bg-rose-500/10 text-rose-100 hover:bg-rose-500/20"
};

export function Button({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return (
    <button
      className={clsx(
        "focus-ring inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
