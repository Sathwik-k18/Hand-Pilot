import type { HandLandmark } from "@/types/gesture";

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17]
] as const;

export const drawHandOverlay = (
  canvas: HTMLCanvasElement,
  landmarks: HandLandmark[],
  options: { showLandmarks: boolean; pinchActive: boolean; trailEffects: boolean }
) => {
  const context = canvas.getContext("2d");
  if (!context) return;

  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  if (!landmarks.length || !options.showLandmarks) return;

  context.save();
  context.lineWidth = 3;
  context.shadowBlur = options.pinchActive ? 18 : 10;
  context.shadowColor = options.pinchActive ? "rgba(168,85,247,.9)" : "rgba(34,211,238,.8)";
  context.strokeStyle = options.pinchActive ? "rgba(216,180,254,.95)" : "rgba(103,232,249,.86)";

  HAND_CONNECTIONS.forEach(([from, to]) => {
    const start = landmarks[from];
    const end = landmarks[to];
    if (!start || !end) return;
    context.beginPath();
    context.moveTo(start.x * width, start.y * height);
    context.lineTo(end.x * width, end.y * height);
    context.stroke();
  });

  landmarks.forEach((point, index) => {
    const radius = [4, 8, 12, 16, 20].includes(index) ? 5 : 3.2;
    context.beginPath();
    context.fillStyle = index === 4 || index === 8 ? "#f0abfc" : "#67e8f9";
    context.arc(point.x * width, point.y * height, radius, 0, Math.PI * 2);
    context.fill();
  });

  if (options.pinchActive && landmarks[4] && landmarks[8]) {
    const x = ((landmarks[4].x + landmarks[8].x) / 2) * width;
    const y = ((landmarks[4].y + landmarks[8].y) / 2) * height;
    context.beginPath();
    context.lineWidth = 2;
    context.strokeStyle = "rgba(255,255,255,.85)";
    context.arc(x, y, 28, 0, Math.PI * 2);
    context.stroke();
  }

  if (options.trailEffects) {
    const indexTip = landmarks[8];
    if (indexTip) {
      const gradient = context.createRadialGradient(indexTip.x * width, indexTip.y * height, 0, indexTip.x * width, indexTip.y * height, 80);
      gradient.addColorStop(0, "rgba(34,211,238,.18)");
      gradient.addColorStop(1, "rgba(34,211,238,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    }
  }

  context.restore();
};
