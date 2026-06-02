"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, Gauge, Hand, RadioTower, Sun, Volume2, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { Slider } from "@/components/ui/Slider";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import type { ActivityItem, AnalyticsSnapshot, GestureState } from "@/types/gesture";

const statCards = [
  { label: "Target FPS", value: "60", detail: "requestAnimationFrame optimized" },
  { label: "Runtime", value: "Local", detail: "No backend or database" },
  { label: "Tracking", value: "1 Hand", detail: "Future-ready for multi-hand" }
];

export function ControlDashboard({ state, analytics, activities }: { state: GestureState; analytics: AnalyticsSnapshot; activities: ActivityItem[] }) {
  const session = `${Math.floor(analytics.sessionSeconds / 60)}m ${analytics.sessionSeconds % 60}s`;

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <Panel title="Control Dashboard" eyebrow="gesture telemetry">
        <div className="space-y-5">
          <Slider label="Volume" value={state.volume} icon={<Volume2 className="h-4 w-4 text-cyan-200" />} tone="cyan" />
          <Slider label="Brightness" value={state.brightness} icon={<Sun className="h-4 w-4 text-blue-200" />} tone="blue" />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <StatusIndicator active={state.handDetected} label="Hand Status" tone="emerald" />
            <StatusIndicator active={state.pinchActive} label="Pinch Status" tone="purple" />
            <StatusIndicator active={state.controlMode} label="Control Mode" tone="cyan" />
            <StatusIndicator active={!state.locked} label="Safety Unlock" tone="amber" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-300"><Gauge className="h-4 w-4 text-cyan-200" />System health</div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-semibold text-white">{state.fps}<span className="ml-1 text-base text-slate-400">FPS</span></span>
              <Badge tone={state.systemHealth === "Optimal" ? "emerald" : state.systemHealth === "Degraded" ? "amber" : "slate"}>{state.systemHealth}</Badge>
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Realtime Analytics" eyebrow="session intelligence">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <Metric icon={<Activity />} label="Session Duration" value={session} />
          <Metric icon={<Hand />} label="Gestures Detected" value={analytics.gesturesDetected.toString()} />
          <Metric icon={<Zap />} label="Control Activations" value={analytics.controlActivations.toString()} />
          <Metric icon={<BarChart3 />} label="Most Used Gesture" value={analytics.mostUsedGesture} />
        </div>
      </Panel>

      <Panel title="Activity Feed" eyebrow="last 10 actions">
        <div className="space-y-3">
          {activities.map((item) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
              <div className="flex items-center justify-between gap-3">
                <Badge tone={item.tone}>{item.label}</Badge>
                <span className="text-[11px] text-slate-500">{new Date(item.timestamp).toLocaleTimeString()}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </Panel>

      <div className="xl:col-span-3 grid gap-4 md:grid-cols-3">
        {statCards.map((card) => (
          <motion.div key={card.label} whileHover={{ y: -4 }} className="glass-panel rounded-3xl p-5">
            <RadioTower className="mb-5 h-5 w-5 text-cyan-200" />
            <p className="hud-text">{card.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{card.value}</p>
            <p className="mt-2 text-sm text-slate-400">{card.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactElement; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">{icon}</div>
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-semibold text-white">{value}</p>
    </div>
  );
}
