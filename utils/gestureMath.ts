import type { GestureDirection, GestureName, HandLandmark } from "@/types/gesture";

const distance = (a: HandLandmark, b: HandLandmark) => Math.hypot(a.x - b.x, a.y - b.y, (a.z ?? 0) - (b.z ?? 0));

export const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));

export const detectPinch = (landmarks: HandLandmark[], sensitivity: number) => {
  const thumbTip = landmarks[4];
  const indexTip = landmarks[8];
  if (!thumbTip || !indexTip) return false;
  return distance(thumbTip, indexTip) < sensitivity;
};

export const detectOpenPalm = (landmarks: HandLandmark[]) => {
  const wrist = landmarks[0];
  const tips = [8, 12, 16, 20].map((index) => landmarks[index]);
  const joints = [6, 10, 14, 18].map((index) => landmarks[index]);
  if (!wrist || tips.some((tip) => !tip) || joints.some((joint) => !joint)) return false;
  return tips.every((tip, index) => tip.y < joints[index].y && distance(tip, wrist) > 0.23);
};

export const detectFist = (landmarks: HandLandmark[]) => {
  const wrist = landmarks[0];
  const tips = [8, 12, 16, 20].map((index) => landmarks[index]);
  const knuckles = [5, 9, 13, 17].map((index) => landmarks[index]);
  if (!wrist || tips.some((tip) => !tip) || knuckles.some((knuckle) => !knuckle)) return false;
  return tips.every((tip, index) => tip.y > knuckles[index].y || distance(tip, wrist) < 0.22);
};

export const detectPeaceSign = (landmarks: HandLandmark[]) => {
  const indexTip = landmarks[8];
  const middleTip = landmarks[12];
  const ringTip = landmarks[16];
  const pinkyTip = landmarks[20];
  const indexPip = landmarks[6];
  const middlePip = landmarks[10];
  const ringPip = landmarks[14];
  const pinkyPip = landmarks[18];
  if (!indexTip || !middleTip || !ringTip || !pinkyTip || !indexPip || !middlePip || !ringPip || !pinkyPip) return false;
  return indexTip.y < indexPip.y && middleTip.y < middlePip.y && ringTip.y > ringPip.y && pinkyTip.y > pinkyPip.y;
};

export const getPinchCenter = (landmarks: HandLandmark[]) => {
  const thumbTip = landmarks[4];
  const indexTip = landmarks[8];
  if (!thumbTip || !indexTip) return undefined;
  return { x: (thumbTip.x + indexTip.x) / 2, y: (thumbTip.y + indexTip.y) / 2 };
};

export const getDirection = (
  previous: { x: number; y: number } | undefined,
  current: { x: number; y: number } | undefined,
  sensitivity: number
): GestureDirection => {
  if (!previous || !current) return "idle";
  const dx = current.x - previous.x;
  const dy = current.y - previous.y;
  if (Math.abs(dx) < sensitivity && Math.abs(dy) < sensitivity) return "idle";
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? "right" : "left";
  return dy > 0 ? "down" : "up";
};

export const describeGesture = (landmarks: HandLandmark[], pinchActive: boolean): GestureName => {
  if (pinchActive) return "Pinch";
  if (detectPeaceSign(landmarks)) return "Peace Sign";
  if (detectOpenPalm(landmarks)) return "Open Palm";
  if (detectFist(landmarks)) return "Closed Fist";
  return landmarks.length ? "Hand Detected" : "Idle";
};
