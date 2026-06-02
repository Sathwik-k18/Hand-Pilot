"use client";

import { useEffect, useRef, type RefObject } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import Webcam from "react-webcam";
import { CameraOff, Crosshair, Lock, Unlock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { GestureState } from "@/types/gesture";

export function CameraStage({
  state,
  cameraError,
  showParticles,
  onResults,
  onCameraError,
  onReady,
  onDemo,
  overlayRef
}: {
  state: GestureState;
  cameraError: string | null;
  showParticles: boolean;
  onResults: (results: MediaPipeResults) => void;
  onCameraError: (message: string | null) => void;
  onReady: (ready: boolean) => void;
  onDemo: () => void;
  overlayRef: RefObject<HTMLCanvasElement>;
}) {
  const webcamRef = useRef<Webcam>(null);
  const cameraRef = useRef<Camera>();
  const handsRef = useRef<Hands>();

  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      try {
        for (let attempt = 0; attempt < 20 && !webcamRef.current?.video; attempt += 1) {
          await new Promise((resolve) => window.setTimeout(resolve, 100));
        }
        const video = webcamRef.current?.video;
        if (!video) throw new Error("Camera video stream is not ready yet. Refresh or use Demo Mode.");

        for (let attempt = 0; attempt < 30 && (!window.Hands || !window.Camera); attempt += 1) {
          await new Promise((resolve) => window.setTimeout(resolve, 100));
        }
        if (!window.Hands || !window.Camera) {
          throw new Error("MediaPipe runtime could not load. Check your connection or use Demo Mode.");
        }

        const hands = new window.Hands({ locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}` });
        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.72,
          minTrackingConfidence: 0.68,
          selfieMode: true
        });
        hands.onResults(onResults);
        handsRef.current = hands;

        const camera = new window.Camera(video, {
          width: 1280,
          height: 720,
          onFrame: async () => {
            if (!cancelled && video.readyState >= 2) await hands.send({ image: video });
          }
        });
        cameraRef.current = camera;
        await camera.start();
        onCameraError(null);
        onReady(true);
      } catch (error) {
        onReady(false);
        onCameraError(error instanceof Error ? error.message : "Unable to initialize camera or MediaPipe runtime.");
      }
    };

    const timer = window.setTimeout(boot, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cameraRef.current?.stop();
      handsRef.current?.close();
    };
  }, [onCameraError, onReady, onResults]);

  return (
    <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950 shadow-2xl shadow-cyan-950/40">
      <Script src="https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js" strategy="afterInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js" strategy="afterInteractive" />
      <Webcam
        ref={webcamRef}
        mirrored
        audio={false}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        videoConstraints={{ facingMode: "user", width: 1280, height: 720 }}
        onUserMediaError={() => onCameraError("Camera permission denied or no camera found. Enable webcam access to use live control.")}
        aria-label="Live webcam feed for gesture tracking"
      />
      <canvas ref={overlayRef} className="absolute inset-0 h-full w-full" width={1280} height={720} />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
      <motion.div
        className="absolute inset-4 rounded-[1.5rem] border"
        animate={{ borderColor: state.handDetected ? "rgba(34,211,238,.75)" : "rgba(148,163,184,.18)", boxShadow: state.handDetected ? "0 0 42px rgba(34,211,238,.25)" : "0 0 0 rgba(0,0,0,0)" }}
      />

      {showParticles ? <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_42%,rgba(34,211,238,.14),transparent_16rem),radial-gradient(circle_at_68%_30%,rgba(168,85,247,.14),transparent_14rem)]" /> : null}

      <div className="absolute left-6 top-6 flex flex-wrap gap-3">
        <Badge tone={state.handDetected ? "emerald" : "amber"}>{state.handDetected ? "Hand Detected" : "Awaiting Hand"}</Badge>
        <Badge tone={state.pinchActive ? "purple" : "slate"}>{state.pinchActive ? "Pinch Active" : "Pinch Standby"}</Badge>
        <Badge tone={state.locked ? "amber" : "cyan"}>{state.locked ? <Lock className="mr-1 h-3 w-3" /> : <Unlock className="mr-1 h-3 w-3" />}{state.locked ? "Locked" : "Unlocked"}</Badge>
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 backdrop-blur-xl sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="hud-text mb-2">Real-time gesture viewport</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">HandPilot OS</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">Pinch to enter control mode, move vertically for volume, horizontally for brightness, and use open-palm/fist holds for safety lock control.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={onDemo}><Crosshair className="mr-2 h-4 w-4" />Demo Pulse</Button>
        </div>
      </div>

      {state.pinchActive ? (
        <motion.div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-300/70" animate={{ scale: [1, 1.18, 1], opacity: [0.85, 0.35, 0.85] }} transition={{ duration: 1.4, repeat: Infinity }} />
      ) : null}

      {cameraError ? (
        <div className="absolute inset-0 grid place-items-center bg-slate-950/88 p-6 text-center backdrop-blur-md">
          <div className="max-w-md rounded-3xl border border-amber-300/30 bg-amber-300/10 p-6">
            <CameraOff className="mx-auto mb-4 h-10 w-10 text-amber-200" />
            <h2 className="text-xl font-semibold text-white">Camera unavailable</h2>
            <p className="mt-2 text-sm leading-6 text-amber-50/80">{cameraError}</p>
            <Button className="mt-5" onClick={onDemo}>Use Demo Mode</Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
