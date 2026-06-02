import { clsx } from "clsx";

export function StatusIndicator({ active, label, tone = "cyan" }: { active: boolean; label: string; tone?: "cyan" | "purple" | "emerald" | "amber" }) {
  const color = {
    cyan: "bg-cyan-300 shadow-cyan-300/60",
    purple: "bg-purple-300 shadow-purple-300/60",
    emerald: "bg-emerald-300 shadow-emerald-300/60",
    amber: "bg-amber-300 shadow-amber-300/60"
  }[tone];

  return (
    <div className="flex items-center gap-2 text-sm text-slate-300" aria-label={label}>
      <span className={clsx("h-2.5 w-2.5 rounded-full shadow-[0_0_16px]", active ? color : "bg-slate-600 shadow-transparent")} />
      {label}
    </div>
  );
}
