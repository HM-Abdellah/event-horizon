import { useEffect, useRef, useState } from "react";
import type { BlackHoleRegionId, BlackHoleSceneController } from "./BlackHoleScene3D.js";
import "./BlackHoleExploration.css";

type Region = {
  id: BlackHoleRegionId;
  name: string;
  shortName: string;
  description: string;
  radius: number;
  color: string;
};

const REGIONS: Region[] = [
  {
    id: "horizon",
    name: "Event horizon",
    shortName: "EVENT HORIZON",
    description:
      "The boundary beyond which future-directed paths cannot return to distant observers. In this Schwarzschild model, its radius is normalized to one Schwarzschild radius.",
    radius: 1,
    color: "#e4a36a",
  },
  {
    id: "photon-sphere",
    name: "Photon sphere",
    shortName: "PHOTON SPHERE",
    description:
      "At 1.5 Schwarzschild radii, circular photon orbits are possible. They are unstable: a small disturbance moves a photon away from the circular orbit.",
    radius: 1.5,
    color: "#72d8e5",
  },
  {
    id: "isco",
    name: "Innermost stable circular orbit",
    shortName: "ISCO",
    description:
      "For a non-rotating Schwarzschild black hole, the innermost stable circular orbit for massive test particles is at 3 Schwarzschild radii.",
    radius: 3,
    color: "#b4c3d4",
  },
  {
    id: "disk",
    name: "Accretion disk",
    shortName: "ACCRETION DISK",
    description:
      "The disk is rendered through traced light paths. The image includes a radial temperature profile, turbulent emission structure, gravitational redshift, and a simplified relativistic Doppler-brightness factor. The gas dynamics remain procedural, not a full plasma simulation.",
    radius: 3.8,
    color: "#e4a36a",
  },
];

type RendererStatus = "loading" | "ready" | "unavailable";

export default function BlackHoleExploration() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<BlackHoleSceneController | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<BlackHoleRegionId>("photon-sphere");
  const [autoRotate, setAutoRotate] = useState(
    () => !(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false),
  );
  const [showMarkers, setShowMarkers] = useState(true);
  const [lensingEnabled, setLensingEnabled] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [rendererStatus, setRendererStatus] = useState<RendererStatus>("loading");
  const [rendererError, setRendererError] = useState<string | null>(null);
  const initialSceneOptions = useRef({
    autoRotate,
    showMarkers,
    selectedRegion,
    zoom,
    enableLensing: lensingEnabled,
  });

  useEffect(() => {
    let mounted = true;
    let scene: BlackHoleSceneController | null = null;

    void import("./BlackHoleScene3D.js")
      .then(({ createBlackHoleScene }) => {
        if (!mounted || !viewportRef.current) return;

        try {
          scene = createBlackHoleScene(viewportRef.current, initialSceneOptions.current);
          if (!mounted) {
            scene.dispose();
            return;
          }
          sceneRef.current = scene;
          setRendererStatus("ready");
        } catch (error) {
          if (mounted) {
            setRendererError(error instanceof Error ? error.message : "Unknown WebGL initialization error");
            setRendererStatus("unavailable");
          }
        }
      })
      .catch((error: unknown) => {
        if (mounted) {
          setRendererError(error instanceof Error ? error.message : "Unable to load the 3D rendering module");
          setRendererStatus("unavailable");
        }
      });

    return () => {
      mounted = false;
      scene?.dispose();
      sceneRef.current = null;
    };
    // Renderer setup is intentionally one-shot; later control changes use the controller effects below.
  }, []);

  useEffect(() => {
    sceneRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  useEffect(() => {
    sceneRef.current?.setShowMarkers(showMarkers);
  }, [showMarkers]);

  useEffect(() => {
    sceneRef.current?.setSelectedRegion(selectedRegion);
  }, [selectedRegion]);

  useEffect(() => {
    sceneRef.current?.setLensing(lensingEnabled);
  }, [lensingEnabled]);

  useEffect(() => {
    sceneRef.current?.setZoom(zoom);
  }, [zoom]);

  const selected = REGIONS.find((region) => region.id === selectedRegion) ?? REGIONS[0]!;

  const resetCamera = () => {
    sceneRef.current?.reset();
    setZoom(1);
  };

  const rendererLabel =
    rendererStatus === "ready"
      ? "THREE.JS / WEBGL 2 · REAL-TIME 3D"
      : rendererStatus === "loading"
        ? "INITIALIZING 3D RENDERER"
        : "WEBGL 2 UNAVAILABLE";

  return (
    <section className="black-hole-exploration" id="overview" aria-labelledby="exploration-title">
      <div className="exploration-stage">
        <div
          ref={viewportRef}
          className="scene-viewport"
          role="group"
          aria-label="Interactive real-time 3D black-hole scene"
        />

        {rendererStatus === "loading" && (
          <div className="scene-renderer-message scene-loading" role="status">
            <span className="scene-loading-indicator" />
            INITIALIZING 3D SPACE
          </div>
        )}

        {rendererStatus === "unavailable" && (
          <>
            <div className="scene-fallback-art" role="img" aria-label="Static schematic of a black hole and its surrounding disk. This is not an interactive 3D rendering.">
              <span className="fallback-disk fallback-disk-outer" />
              <span className="fallback-disk fallback-disk-inner" />
              <span className="fallback-horizon" />
              <span className="fallback-caption">STATIC SCHEMATIC · WEBGL 2 UNAVAILABLE</span>
            </div>
            <div className="scene-renderer-message scene-fallback" role="status" aria-label="3D graphics unavailable">
              <strong>3D graphics unavailable</strong>
              <span>This device could not initialize WebGL 2. A static reference schematic is shown instead; the interactive 3D scene requires WebGL 2 support.</span>
              {rendererError && <code className="scene-error-detail">{rendererError}</code>}
            </div>
          </>
        )}

        <div className="scene-vignette" aria-hidden="true" />

        <div className="scene-topline">
          <span>
            <i className="scene-live-dot" /> {rendererLabel}
          </span>
          <span>SCHWARZSCHILD SPACETIME <b>/</b> CONCEPTUAL MODEL</span>
          {rendererStatus === "ready" && (
            <span className="scene-physics-badge">NULL-GEODESIC RAY TRACING · GPU</span>
          )}
        </div>

        <div className="exploration-copy">
          <p className="eyebrow"><span className="status-dot" /> AN INTERACTIVE COMPUTATIONAL LABORATORY</p>
          <h1 id="exploration-title">Beyond the <span>event horizon.</span></h1>
          <p className="exploration-description">
            Enter a navigable 3D scene around a non-rotating black hole. Orbit the camera, move through the stellar environment, and inspect the key Schwarzschild regions.
          </p>
          <a className="exploration-cta" href="#explore">
            Explore the concepts <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="scene-readout scene-readout-left" aria-label="Reference model: Schwarzschild spacetime">
          <span>REFERENCE MODEL</span>
          <strong>SCHWARZSCHILD</strong>
        </div>
        <div className="scene-readout scene-readout-right" aria-label="Scene engine: Three.js WebGL 2">
          <span>RENDER ENGINE</span>
          <strong>THREE.JS / WEBGL 2</strong>
        </div>
      </div>

      <div className="exploration-console">
        <div className="scene-controls" role="group" aria-label="Scene controls">
          <button
            type="button"
            className={autoRotate ? "scene-control is-active" : "scene-control"}
            aria-pressed={autoRotate}
            onClick={() => setAutoRotate((current) => !current)}
          >
            <span aria-hidden="true">{autoRotate ? "Ⅱ" : "▶"}</span>
            {autoRotate ? "Pause orbit" : "Auto orbit"}
          </button>
          <button
            type="button"
            className={showMarkers ? "scene-control is-active" : "scene-control"}
            aria-pressed={showMarkers}
            onClick={() => setShowMarkers((current) => !current)}
          >
            <span aria-hidden="true">◎</span>
            {showMarkers ? "Hide orbits" : "Show orbits"}
          </button>
          <button
            type="button"
            className={lensingEnabled ? "scene-control is-active lensing-control" : "scene-control lensing-control"}
            aria-pressed={lensingEnabled}
            onClick={() => setLensingEnabled((current) => !current)}
          >
            <span aria-hidden="true">◉</span>
            {lensingEnabled ? "Lensing ON" : "Lensing OFF"}
          </button>
          <label className="zoom-control">
            <span>ZOOM</span>
            <input
              aria-label="Scene zoom"
              type="range"
              min="0.72"
              max="1.65"
              step="0.01"
              value={zoom}
              onChange={(event) => setZoom(Number(event.target.value))}
            />
          </label>
          <button type="button" className="scene-control reset-control" onClick={resetCamera}>
            Reset view ↺
          </button>
        </div>

        <div className="region-explorer">
          <div className="region-selector" role="group" aria-label="Explore a black hole region">
            {REGIONS.map((region) => (
              <button
                key={region.id}
                type="button"
                className={selectedRegion === region.id ? "region-button is-selected" : "region-button"}
                aria-pressed={selectedRegion === region.id}
                onClick={() => setSelectedRegion(region.id)}
              >
                <span className="region-dot" style={{ backgroundColor: region.color }} />
                {region.shortName}
              </button>
            ))}
          </div>
          <article className="region-detail" aria-live="polite">
            <div className="region-detail-heading">
              <span>SELECTED REGION</span>
              <span>{selected.radius.toFixed(1)} rₛ</span>
            </div>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
          </article>
        </div>
      </div>

      <p className="scene-disclaimer">
        REAL-TIME 3D + SCHWARZSCHILD RAY TRACING · A GPU pass numerically integrates the Schwarzschild null-geodesic orbit equation with RK4 for light rays near the black hole, producing a curved background, capture shadow, and lensed disk images. Disk brightness includes simplified gravitational-redshift and relativistic Doppler weighting. The emitting gas pattern is procedural: this is not a GRMHD plasma simulation, and the model does not include black-hole spin (Kerr spacetime).
      </p>
    </section>
  );
}
