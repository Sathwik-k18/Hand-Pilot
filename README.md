# HandPilot

HandPilot is a premium, browser-only gesture-controlled interface built with Next.js, TypeScript, Tailwind CSS, Framer Motion, React Webcam, and MediaPipe Hands. It is designed as a portfolio-quality futuristic operating surface inspired by Vision Pro, Tesla UI, modern SaaS dashboards, Surface Hub, and cinematic HUD systems.

## Experience

- Live webcam viewport with permission and failure handling.
- MediaPipe Hands integration loaded in the browser from the official JavaScript runtime CDN.
- Canvas-rendered hand landmarks, skeleton lines, pinch rings, and optional trails.
- Pinch control mode for virtual volume and brightness.
- Open-palm unlock and closed-fist lock safety system.
- Real-time dashboard for FPS, gesture status, direction, session analytics, system health, and activity logs.
- Settings drawer for pinch sensitivity, motion sensitivity, voice feedback, particles, trails, and landmark visibility.
- Portfolio mode section for recruiters, judges, and future architecture review.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, allow camera access, and hold your hand in view. Use the Demo Pulse button if a webcam is unavailable.

## Architecture

```text
app/                 Next.js app shell and global styles
components/ui/       Reusable design-system primitives
components/handpilot Product-specific dashboard and camera modules
hooks/               Gesture orchestration and state management
services/            Canvas rendering and browser API services
types/               Shared TypeScript contracts
utils/               Pure gesture math and detection helpers
```

The code intentionally keeps browser APIs, rendering, gesture math, and UI composition separate so future upgrades such as multi-hand tracking, Electron, desktop automation, voice commands, or custom gesture training can be added without a major rewrite.
