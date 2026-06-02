import { clsx } from "clsx";

const tones = {
  cyan: "border-cyan-300/30 bg-cyan-300/10 text-cyan-100",
  blue: "border-blue-300/30 bg-blue-300/10 text-blue-100",
  purple: "border-purple-300/30 bg-purple-300/10 text-purple-100",
  emerald: "border-emerald-300/30 bg-emerald-300/10 text-emerald-100",
  amber: "border-amber-300/30 bg-amber-300/10 text-amber-100",
  slate: "border-slate-300/20 bg-white/5 text-slate-200"
};

export function Badge({ children, tone = "slate", className }: { children: React.ReactNode; tone?: keyof typeof tones; className?: string }) {
  return <span className={clsx("inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}
