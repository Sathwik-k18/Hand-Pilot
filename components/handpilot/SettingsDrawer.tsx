"use client";

import { motion } from "framer-motion";
import { RotateCcw, Settings } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { GestureSettings } from "@/types/gesture";

export function SettingsDrawer({ settings, updateSetting, resetSettings }: { settings: GestureSettings; updateSetting: <Key extends keyof GestureSettings>(key: Key, value: GestureSettings[Key]) => void; resetSettings: () => void }) {
  return (
    <Card className="sticky top-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-purple-300/10 p-3 text-purple-200"><Settings className="h-5 w-5" /></div>
        <div>
          <p className="hud-text">settings panel</p>
          <h2 className="text-lg font-semibold text-white">Gesture Profile</h2>
        </div>
      </div>
      <div className="space-y-5">
        <Range label="Pinch Sensitivity" value={settings.pinchSensitivity} min={0.035} max={0.11} step={0.005} onChange={(value) => updateSetting("pinchSensitivity", value)} />
        <Range label="Motion Sensitivity" value={settings.motionSensitivity} min={0.008} max={0.05} step={0.002} onChange={(value) => updateSetting("motionSensitivity", value)} />
        <Toggle label="Voice Feedback" value={settings.voiceFeedback} onChange={(value) => updateSetting("voiceFeedback", value)} />
        <Toggle label="Particle Effects" value={settings.particleEffects} onChange={(value) => updateSetting("particleEffects", value)} />
        <Toggle label="Trail Effects" value={settings.trailEffects} onChange={(value) => updateSetting("trailEffects", value)} />
        <Toggle label="Landmark Visibility" value={settings.showLandmarks} onChange={(value) => updateSetting("showLandmarks", value)} />
        <Button variant="ghost" className="w-full" onClick={resetSettings}><RotateCcw className="mr-2 h-4 w-4" />Reset Settings</Button>
      </div>
    </Card>
  );
}

function Range({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  return (
    <label className="block text-sm text-slate-300">
      <span className="mb-2 flex justify-between"><span>{label}</span><span className="font-mono text-cyan-100">{value.toFixed(3)}</span></span>
      <input className="focus-ring h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-cyan-300" type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" className="focus-ring flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left text-sm text-slate-200" onClick={() => onChange(!value)} aria-pressed={value}>
      {label}
      <motion.span className="relative h-6 w-11 rounded-full bg-slate-800 p-1" animate={{ backgroundColor: value ? "rgba(34,211,238,.35)" : "rgba(30,41,59,1)" }}>
        <motion.span className="block h-4 w-4 rounded-full bg-white" animate={{ x: value ? 20 : 0 }} />
      </motion.span>
    </button>
  );
}
