"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CameraStage } from "@/components/handpilot/CameraStage";
import { ControlDashboard } from "@/components/handpilot/Dashboard";
import { Header } from "@/components/handpilot/Header";
import { PortfolioMode } from "@/components/handpilot/PortfolioMode";
import { SettingsDrawer } from "@/components/handpilot/SettingsDrawer";
import { useGestureEngine } from "@/hooks/useGestureEngine";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useGestureEngine(canvasRef);


  return (
    <main className="mx-auto min-h-screen w-full max-w-[1800px] px-4 pb-10 sm:px-6 lg:px-8">
      <Header mediaPipeReady={engine.mediaPipeReady} demoMode={engine.demoMode} />
      <div className="grid gap-5 2xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <CameraStage
              state={engine.state}
              cameraError={engine.cameraError}
              showParticles={engine.settings.particleEffects}
              onResults={engine.handleResults}
              onCameraError={engine.setCameraError}
              onReady={engine.setMediaPipeReady}
              onDemo={engine.simulateDemoPulse}
              overlayRef={canvasRef}
            />
          </motion.div>
          <ControlDashboard state={engine.state} analytics={engine.analytics} activities={engine.activities} />
          <section id="portfolio">
            <PortfolioMode />
          </section>
        </div>
        <aside aria-label="Settings drawer">
          <SettingsDrawer settings={engine.settings} updateSetting={engine.updateSetting} resetSettings={engine.resetSettings} />
        </aside>
      </div>
    </main>
  );
}
