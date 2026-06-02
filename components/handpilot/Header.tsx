"use client";

import { Github, HandMetal, MonitorCog } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function Header({ mediaPipeReady, demoMode }: { mediaPipeReady: boolean; demoMode: boolean }) {
  return (
    <header className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-100 shadow-glow">
          <HandMetal className="h-6 w-6" />
        </div>
        <div>
          <p className="hud-text">HandPilot</p>
          <h1 className="text-xl font-semibold text-white">Gesture-Controlled Interface</h1>
        </div>
      </div>
      <nav className="flex flex-wrap items-center gap-3" aria-label="Application status and links">
        <Badge tone={mediaPipeReady ? "emerald" : "amber"}>{mediaPipeReady ? "MediaPipe Ready" : "Booting Vision"}</Badge>
        <Badge tone={demoMode ? "purple" : "cyan"}>{demoMode ? "Demo Active" : "Live Local"}</Badge>
        <Button variant="ghost" className="pointer-events-none"><MonitorCog className="mr-2 h-4 w-4" />Browser-only</Button>
        <a className="focus-ring inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100" href="#portfolio"><Github className="mr-2 h-4 w-4" />Portfolio</a>
      </nav>
    </header>
  );
}
