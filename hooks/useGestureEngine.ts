"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { ActivityItem, AnalyticsSnapshot, GestureSettings, GestureState, HandLandmark } from "@/types/gesture";
import { drawHandOverlay } from "@/services/canvasRenderer";
import { speak } from "@/services/voiceFeedback";
import { clamp, describeGesture, detectFist, detectOpenPalm, detectPinch, getDirection, getPinchCenter } from "@/utils/gestureMath";

const DEFAULT_SETTINGS: GestureSettings = {
  pinchSensitivity: 0.065,
  motionSensitivity: 0.018,
  voiceFeedback: true,
  particleEffects: true,
  trailEffects: true,
  showLandmarks: true
};

const DEFAULT_STATE: GestureState = {
  handDetected: false,
  pinchActive: false,
  locked: false,
  controlMode: false,
  currentGesture: "Idle",
  direction: "idle",
  volume: 54,
  brightness: 68,
  fps: 60,
  gestureCount: 0,
  controlActivations: 0,
  systemHealth: "Offline"
};

const newActivity = (label: string, value: string, tone: ActivityItem["tone"]): ActivityItem => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  label,
  value,
  timestamp: Date.now(),
  tone
});

export const useGestureEngine = (canvasRef: RefObject<HTMLCanvasElement>) => {
  const [state, setState] = useState<GestureState>(DEFAULT_STATE);
  const [settings, setSettings] = useState<GestureSettings>(DEFAULT_SETTINGS);
  const [activities, setActivities] = useState<ActivityItem[]>([
    newActivity("System boot", "HandPilot local runtime initialized", "cyan")
  ]);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [mediaPipeReady, setMediaPipeReady] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  const previousPinchCenter = useRef<{ x: number; y: number }>();
  const lastFrameAt = useRef(performance.now());
  const sessionStartedAt = useRef(Date.now());
  const gestureFrequency = useRef<Record<string, number>>({});
  const holdState = useRef({ openPalm: 0, fist: 0 });
  const stateRef = useRef(state);
  const settingsRef = useRef(settings);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const pushActivity = useCallback((item: ActivityItem) => {
    setActivities((current) => [item, ...current].slice(0, 10));
  }, []);

  const updateSetting = useCallback(<Key extends keyof GestureSettings>(key: Key, value: GestureSettings[Key]) => {
    setSettings((current) => ({ ...current, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    pushActivity(newActivity("Settings reset", "Default gesture profile restored", "blue"));
  }, [pushActivity]);

  const handleResults = useCallback((results: MediaPipeResults) => {
    const canvas = canvasRef.current;
    const landmarks = (results.multiHandLandmarks?.[0] ?? []) as HandLandmark[];
    const handDetected = landmarks.length > 0;
    const now = performance.now();
    const fps = Math.round(1000 / Math.max(16, now - lastFrameAt.current));
    lastFrameAt.current = now;

    const activeSettings = settingsRef.current;
    const pinchActive = handDetected && detectPinch(landmarks, activeSettings.pinchSensitivity);
    const pinchCenter = getPinchCenter(landmarks);
    const direction = pinchActive ? getDirection(previousPinchCenter.current, pinchCenter, activeSettings.motionSensitivity) : "idle";
    const openPalm = handDetected && detectOpenPalm(landmarks);
    const fist = handDetected && detectFist(landmarks);
    const currentGesture = handDetected ? describeGesture(landmarks, pinchActive) : "Idle";

    if (canvas) {
      drawHandOverlay(canvas, landmarks, {
        showLandmarks: activeSettings.showLandmarks,
        pinchActive,
        trailEffects: activeSettings.trailEffects
      });
    }

    if (openPalm) holdState.current.openPalm += 1;
    else holdState.current.openPalm = 0;
    if (fist) holdState.current.fist += 1;
    else holdState.current.fist = 0;

    let activity: ActivityItem | undefined;
    let voice: string | undefined;

    setState((current) => {
      let volume = current.volume;
      let brightness = current.brightness;
      let locked = current.locked;
      let controlActivations = current.controlActivations;
      const controlMode = pinchActive && !locked;

      if (holdState.current.openPalm === 18 && locked) {
        locked = false;
        activity = newActivity("Unlocked", "Open palm hold accepted", "emerald");
        voice = "HandPilot unlocked";
      }
      if (holdState.current.fist === 18 && !locked) {
        locked = true;
        activity = newActivity("Locked", "Closed fist safety lock enabled", "amber");
        voice = "HandPilot locked";
      }

      if (controlMode && !current.controlMode) {
        controlActivations += 1;
        activity = newActivity("Control mode", "Pinch command channel activated", "purple");
        voice = "Control mode activated";
      }

      if (controlMode && direction !== "idle") {
        const delta = direction === "up" || direction === "right" ? 2 : -2;
        if (direction === "up" || direction === "down") {
          volume = clamp(volume + delta);
          activity = newActivity("Volume", `${direction === "up" ? "Increased" : "Decreased"} to ${volume}%`, "cyan");
          voice = direction === "up" ? "Volume increased" : "Volume decreased";
        } else {
          brightness = clamp(brightness + delta);
          activity = newActivity("Brightness", `${direction === "right" ? "Increased" : "Decreased"} to ${brightness}%`, "blue");
          voice = direction === "right" ? "Brightness increased" : "Brightness decreased";
        }
      }

      const nextGestureCount = handDetected && currentGesture !== current.currentGesture ? current.gestureCount + 1 : current.gestureCount;
      if (handDetected && currentGesture !== current.currentGesture) {
        gestureFrequency.current[currentGesture] = (gestureFrequency.current[currentGesture] ?? 0) + 1;
      }

      return {
        ...current,
        handDetected,
        pinchActive,
        locked,
        controlMode,
        currentGesture,
        direction,
        volume,
        brightness,
        fps,
        gestureCount: nextGestureCount,
        controlActivations,
        systemHealth: handDetected ? (fps < 30 ? "Degraded" : "Optimal") : "Offline"
      };
    });

    if (activity) pushActivity(activity);
    if (voice) speak(voice, activeSettings.voiceFeedback);
    previousPinchCenter.current = pinchActive ? pinchCenter : undefined;
  }, [canvasRef, pushActivity]);

  const analytics = useMemo<AnalyticsSnapshot>(() => {
    const mostUsedGesture = Object.entries(gestureFrequency.current).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Awaiting input";
    return {
      sessionSeconds: Math.floor((Date.now() - sessionStartedAt.current) / 1000),
      gesturesDetected: state.gestureCount,
      controlActivations: state.controlActivations,
      mostUsedGesture
    };
  }, [state.controlActivations, state.gestureCount]);

  const simulateDemoPulse = useCallback(() => {
    setDemoMode((current) => !current);
    setState((current) => ({
      ...current,
      handDetected: true,
      pinchActive: !demoMode,
      controlMode: !demoMode,
      currentGesture: !demoMode ? "Pinch" : "Open Palm",
      direction: !demoMode ? "right" : "idle",
      systemHealth: "Optimal",
      gestureCount: current.gestureCount + 1,
      controlActivations: current.controlActivations + (!demoMode ? 1 : 0)
    }));
    pushActivity(newActivity("Demo mode", demoMode ? "Live gesture stream restored" : "Portfolio simulation activated", "purple"));
  }, [demoMode, pushActivity]);

  return {
    state,
    settings,
    activities,
    analytics,
    cameraError,
    mediaPipeReady,
    demoMode,
    setCameraError,
    setMediaPipeReady,
    handleResults,
    updateSetting,
    resetSettings,
    simulateDemoPulse
  };
};
