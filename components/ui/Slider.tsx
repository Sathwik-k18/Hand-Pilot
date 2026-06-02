import { motion } from "framer-motion";
import { clsx } from "clsx";

export function Slider({ label, value, icon, tone = "cyan" }: { label: string; value: number; icon: React.ReactNode; tone?: "cyan" | "purple" | "blue" }) {
  const gradients = {
    cyan: "from-cyan-300 to-blue-500",
    purple: "from-purple-300 to-fuchsia-500",
    blue: "from-blue-300 to-cyan-500"
  };

  return (
    <div className="space-y-3" aria-label={`${label} ${value}%`}>
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 font-medium text-slate-200">{icon}{label}</span>
        <span className="font-mono text-cyan-100">{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border border-white/10 bg-slate-950/80">
        <motion.div
          className={clsx("h-full rounded-full bg-gradient-to-r", gradients[tone])}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
        />
      </div>
    </div>
  );
}
