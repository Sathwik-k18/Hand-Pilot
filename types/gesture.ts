export type GestureDirection = "idle" | "up" | "down" | "left" | "right";

export type GestureName =
  | "Idle"
  | "Hand Detected"
  | "Pinch"
  | "Open Palm"
  | "Closed Fist"
  | "Peace Sign"
  | "Swipe Left"
  | "Swipe Right";

export type HandLandmark = {
  x: number;
  y: number;
  z?: number;
};

export type GestureSettings = {
  pinchSensitivity: number;
  motionSensitivity: number;
  voiceFeedback: boolean;
  particleEffects: boolean;
  trailEffects: boolean;
  showLandmarks: boolean;
};

export type GestureState = {
  handDetected: boolean;
  pinchActive: boolean;
  locked: boolean;
  controlMode: boolean;
  currentGesture: GestureName;
  direction: GestureDirection;
  volume: number;
  brightness: number;
  fps: number;
  gestureCount: number;
  controlActivations: number;
  systemHealth: "Optimal" | "Degraded" | "Offline";
};

export type ActivityItem = {
  id: string;
  label: string;
  value: string;
  timestamp: number;
  tone: "cyan" | "blue" | "purple" | "emerald" | "amber";
};

export type AnalyticsSnapshot = {
  sessionSeconds: number;
  gesturesDetected: number;
  controlActivations: number;
  mostUsedGesture: string;
};
