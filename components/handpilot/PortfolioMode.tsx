"use client";

import { motion } from "framer-motion";
import { Cpu, Layers3, Rocket, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";

const features = ["Webcam + MediaPipe Hands", "Pinch motion controls", "Safety lock gestures", "Voice feedback", "Live analytics", "Portfolio demo mode"];
const architecture = ["components/ for reusable UI", "hooks/ for gesture orchestration", "services/ for canvas and browser APIs", "utils/ for pure gesture math", "types/ for scalable contracts"];

export function PortfolioMode() {
  return (
    <Card className="overflow-hidden">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="hud-text mb-3">portfolio mode</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white">A futuristic gesture-control OS built for judges, recruiters, and real users.</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">HandPilot is architected as a local-first browser product: no backend, no database, no custom ML pipeline. It emphasizes smooth interaction loops, accessible controls, user-friendly failure states, and a design system ready for expansion into multi-hand tracking, desktop automation, Electron, and custom gesture training.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => <div key={feature} className="rounded-2xl border border-cyan-300/10 bg-cyan-300/5 p-3 text-sm text-cyan-50">{feature}</div>)}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <PortfolioCard icon={<Rocket />} title="Experience" copy="Premium HUD visuals, glass panels, neon feedback, animated sliders, and clear gesture confirmations." />
          <PortfolioCard icon={<Cpu />} title="Performance" copy="Canvas rendering is isolated from React state to reduce re-renders and preserve responsive tracking." />
          <PortfolioCard icon={<Layers3 />} title="Architecture" copy={architecture.join(" • ")} />
          <PortfolioCard icon={<ShieldCheck />} title="Safety" copy="Open-palm unlock and closed-fist lock reduce accidental control activation." />
        </div>
      </div>
    </Card>
  );
}

function PortfolioCard({ icon, title, copy }: { icon: React.ReactElement; title: string; copy: string }) {
  return (
    <motion.div whileHover={{ y: -5, scale: 1.01 }} className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-300/10 text-purple-200">{icon}</div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p>
    </motion.div>
  );
}
