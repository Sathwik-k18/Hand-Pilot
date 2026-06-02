declare global {
  type MediaPipeLandmark = { x: number; y: number; z?: number };
  type MediaPipeResults = { multiHandLandmarks?: MediaPipeLandmark[][] };

  class Hands {
    constructor(config: { locateFile: (file: string) => string });
    setOptions(options: Record<string, unknown>): void;
    onResults(callback: (results: MediaPipeResults) => void): void;
    send(input: { image: HTMLVideoElement }): Promise<void>;
    close(): Promise<void> | void;
  }

  class Camera {
    constructor(video: HTMLVideoElement, config: { width: number; height: number; onFrame: () => Promise<void> });
    start(): Promise<void>;
    stop(): void;
  }

  interface Window {
    Hands?: typeof Hands;
    Camera?: typeof Camera;
  }
}

export {};
