export type BlackHoleRegionId = "horizon" | "photon-sphere" | "isco" | "disk";

export interface BlackHoleSceneOptions {
  autoRotate: boolean;
  zoom: number;
  enableLensing: boolean;
}

export interface BlackHoleSceneController {
  setAutoRotate(enabled: boolean): void;
  setLensing(enabled: boolean): void;
  setZoom(value: number): void;
  reset(): void;
  dispose(): void;
}

export function createBlackHoleScene(
  container: HTMLDivElement,
  options: BlackHoleSceneOptions,
): BlackHoleSceneController;
