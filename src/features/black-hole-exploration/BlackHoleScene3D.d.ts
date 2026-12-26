export type BlackHoleRegionId = "horizon" | "photon-sphere" | "isco" | "disk";

export interface BlackHoleSceneOptions {
  autoRotate: boolean;
  showMarkers: boolean;
  selectedRegion: BlackHoleRegionId;
  zoom: number;
  enableLensing: boolean;
}

export interface BlackHoleSceneController {
  setAutoRotate(enabled: boolean): void;
  setShowMarkers(enabled: boolean): void;
  setSelectedRegion(regionId: BlackHoleRegionId): void;
  setLensing(enabled: boolean): void;
  setZoom(value: number): void;
  reset(): void;
  dispose(): void;
}

export function createBlackHoleScene(
  container: HTMLDivElement,
  options: BlackHoleSceneOptions,
): BlackHoleSceneController;
