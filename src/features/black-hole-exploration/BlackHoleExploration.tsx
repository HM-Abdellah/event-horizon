import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import "./BlackHoleExploration.css";

type RegionId = "horizon" | "photon-sphere" | "isco" | "disk";

type Region = {
  id: RegionId;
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
      "A disk is made of surrounding matter, not part of the black hole. This artistic particle field is a visual model, not a hydrodynamic simulation.",
    radius: 3.8,
    color: "#e4a36a",
  },
];

type Particle = {
  radius: number;
  angle: number;
  height: number;
  speed: number;
  size: number;
  warmth: number;
};

type Point3D = { x: number; y: number; z: number };

const PARTICLES: Particle[] = Array.from({ length: 620 }, (_, index) => {
  const seed = index + 1;
  const pseudoRandom = (value: number) => {
    const result = Math.sin(value * 127.1 + 311.7) * 43758.5453;
    return result - Math.floor(result);
  };

  return {
    radius: 3.15 + pseudoRandom(seed) * 2.05,
    angle: pseudoRandom(seed * 2.17) * Math.PI * 2,
    height: (pseudoRandom(seed * 3.31) - 0.5) * 0.12,
    speed: 0.12 + pseudoRandom(seed * 4.73) * 0.2,
    size: 0.45 + pseudoRandom(seed * 5.19) * 1.35,
    warmth: pseudoRandom(seed * 6.41),
  };
});

const STARS = Array.from({ length: 180 }, (_, index) => {
  const seed = index + 1;
  const pseudoRandom = (value: number) => {
    const result = Math.sin(value * 78.233 + 17.17) * 43758.5453;
    return result - Math.floor(result);
  };

  return {
    x: pseudoRandom(seed),
    y: pseudoRandom(seed * 2.3),
    radius: 0.35 + pseudoRandom(seed * 4.1) * 1.15,
    alpha: 0.2 + pseudoRandom(seed * 5.7) * 0.6,
  };
});

function rotatePoint(point: Point3D, yaw: number, pitch: number): Point3D {
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const x = point.x * cosYaw + point.z * sinYaw;
  const z = -point.x * sinYaw + point.z * cosYaw;
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);

  return {
    x,
    y: point.y * cosPitch - z * sinPitch,
    z: point.y * sinPitch + z * cosPitch,
  };
}

function projectPoint(
  point: Point3D,
  yaw: number,
  pitch: number,
  distance: number,
  focalLength: number,
  centerX: number,
  centerY: number,
): { x: number; y: number; scale: number; depth: number } | null {
  const rotated = rotatePoint(point, yaw, pitch);
  const depth = distance - rotated.z;
  if (depth <= 0.1) return null;

  const scale = focalLength / depth;
  return {
    x: centerX + rotated.x * scale,
    y: centerY - rotated.y * scale,
    scale,
    depth,
  };
}

function drawRing(
  context: CanvasRenderingContext2D,
  radius: number,
  yaw: number,
  pitch: number,
  distance: number,
  focalLength: number,
  centerX: number,
  centerY: number,
  color: string,
  alpha: number,
) {
  context.beginPath();
  let started = false;

  for (let index = 0; index <= 120; index += 1) {
    const angle = (index / 120) * Math.PI * 2;
    const point = projectPoint(
      { x: Math.cos(angle) * radius, y: 0, z: Math.sin(angle) * radius },
      yaw,
      pitch,
      distance,
      focalLength,
      centerX,
      centerY,
    );

    if (!point) continue;
    if (!started) {
      context.moveTo(point.x, point.y);
      started = true;
    } else {
      context.lineTo(point.x, point.y);
    }
  }

  context.closePath();
  context.strokeStyle = color;
  context.globalAlpha = alpha;
  context.lineWidth = 1;
  context.stroke();
  context.globalAlpha = 1;
}

export default function BlackHoleExploration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cameraRef = useRef({ yaw: -0.28, pitch: 0.94, zoom: 1 });
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const settingsRef = useRef({ autoRotate: true, showMarkers: true, selectedRegion: "photon-sphere" as RegionId });
  const [selectedRegion, setSelectedRegion] = useState<RegionId>("photon-sphere");
  const [autoRotate, setAutoRotate] = useState(
    () => !(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false),
  );
  const [showMarkers, setShowMarkers] = useState(true);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    settingsRef.current = { autoRotate, showMarkers, selectedRegion };
  }, [autoRotate, showMarkers, selectedRegion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let lastTime = 0;
    let elapsed = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const render = (time: number) => {
      const delta = lastTime === 0 ? 0 : Math.min((time - lastTime) / 1000, 0.04);
      lastTime = time;
      elapsed += delta;

      const camera = cameraRef.current;
      if (settingsRef.current.autoRotate && !dragRef.current.active) {
        camera.yaw += delta * 0.075;
      }

      context.clearRect(0, 0, width, height);
      const background = context.createRadialGradient(
        width * 0.52,
        height * 0.48,
        0,
        width * 0.52,
        height * 0.48,
        Math.max(width, height) * 0.75,
      );
      background.addColorStop(0, "#111a25");
      background.addColorStop(0.55, "#080d13");
      background.addColorStop(1, "#04060b");
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      for (const star of STARS) {
        const twinkle = 0.78 + Math.sin(elapsed * 0.8 + star.x * 18) * 0.22;
        context.beginPath();
        context.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(207, 224, 245, ${star.alpha * twinkle})`;
        context.fill();
      }

      const centerX = width * (width >= 900 ? 0.62 : width > 700 ? 0.70 : 0.5);
      const centerY = height * (width >= 900 ? 0.54 : width <= 700 ? 0.68 : 0.62);
      const focalLength = Math.min(width, height) * 1.2;
      const distance = 9.2 / camera.zoom;
      const particlePoints = PARTICLES.map((particle) => {
        const angle = particle.angle + elapsed * particle.speed;
        const point = projectPoint(
          {
            x: Math.cos(angle) * particle.radius,
            y: particle.height,
            z: Math.sin(angle) * particle.radius,
          },
          camera.yaw,
          camera.pitch,
          distance,
          focalLength,
          centerX,
          centerY,
        );

        return { particle, point };
      }).filter((item) => item.point !== null) as {
        particle: Particle;
        point: NonNullable<ReturnType<typeof projectPoint>>;
      }[];

      particlePoints.sort((a, b) => b.point.depth - a.point.depth);

      const drawParticles = (nearSide: boolean) => {
        for (const item of particlePoints) {
          const isNear = item.point.depth < distance;
          if (isNear !== nearSide) continue;
          const { particle, point } = item;
          const radius = Math.max(0.45, particle.size * point.scale * 0.018);
          const alpha = Math.max(0.12, Math.min(0.9, 1.05 - point.depth / (distance * 1.9)));
          context.beginPath();
          context.arc(point.x, point.y, radius, 0, Math.PI * 2);
          context.fillStyle =
            particle.warmth > 0.56
              ? `rgba(238, 181, 126, ${alpha})`
              : `rgba(119, 211, 222, ${alpha * 0.82})`;
          context.shadowColor = particle.warmth > 0.56 ? "#e4a36a" : "#72d8e5";
          context.shadowBlur = radius * 3.5;
          context.fill();
        }
        context.shadowBlur = 0;
      };

      drawParticles(false);

      const projectedCenter = projectPoint(
        { x: 0, y: 0, z: 0 },
        camera.yaw,
        camera.pitch,
        distance,
        focalLength,
        centerX,
        centerY,
      );
      const horizonRadius = projectedCenter ? focalLength / distance : 30;
      const holeRadius = Math.max(18, horizonRadius * 0.82);

      const shadow = context.createRadialGradient(
        centerX,
        centerY,
        holeRadius * 0.7,
        centerX,
        centerY,
        holeRadius * 1.8,
      );
      shadow.addColorStop(0, "rgba(0, 0, 0, 1)");
      shadow.addColorStop(0.62, "rgba(0, 0, 0, 0.98)");
      shadow.addColorStop(0.82, "rgba(5, 8, 14, 0.86)");
      shadow.addColorStop(1, "rgba(5, 8, 14, 0)");
      context.beginPath();
      context.arc(centerX, centerY, holeRadius * 1.8, 0, Math.PI * 2);
      context.fillStyle = shadow;
      context.fill();

      context.beginPath();
      context.arc(centerX, centerY, holeRadius, 0, Math.PI * 2);
      context.fillStyle = "#020307";
      context.fill();
      context.strokeStyle = "rgba(228, 163, 106, 0.82)";
      context.lineWidth = 1.2;
      context.stroke();

      drawParticles(true);

      if (settingsRef.current.showMarkers) {
        drawRing(context, 1.5, camera.yaw, camera.pitch, distance, focalLength, centerX, centerY, "#72d8e5", 0.58);
        drawRing(context, 3, camera.yaw, camera.pitch, distance, focalLength, centerX, centerY, "#b4c3d4", 0.38);
        const selectedMarker = REGIONS.find((region) => region.id === settingsRef.current.selectedRegion);
        if (selectedMarker) {
          drawRing(context, selectedMarker.radius, camera.yaw, camera.pitch, distance, focalLength, centerX, centerY, selectedMarker.color, 0.96);
        }
      }

      const vignette = context.createRadialGradient(
        centerX,
        centerY,
        Math.min(width, height) * 0.22,
        centerX,
        centerY,
        Math.max(width, height) * 0.72,
      );
      vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
      vignette.addColorStop(1, "rgba(0, 0, 0, 0.5)");
      context.fillStyle = vignette;
      context.fillRect(0, 0, width, height);

      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    cameraRef.current.zoom = zoom;
  }, [zoom]);

  const selected = REGIONS.find((region) => region.id === selectedRegion) ?? REGIONS[0]!;

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const deltaX = event.clientX - dragRef.current.x;
    const deltaY = event.clientY - dragRef.current.y;
    dragRef.current.x = event.clientX;
    dragRef.current.y = event.clientY;
    cameraRef.current.yaw += deltaX * 0.006;
    cameraRef.current.pitch = Math.max(0.25, Math.min(1.38, cameraRef.current.pitch + deltaY * 0.004));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const resetCamera = () => {
    cameraRef.current = { yaw: -0.28, pitch: 0.94, zoom: 1 };
    setZoom(1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLCanvasElement>) => {
    const step = 0.12;
    switch (event.key) {
      case "ArrowLeft":
        cameraRef.current.yaw -= step;
        break;
      case "ArrowRight":
        cameraRef.current.yaw += step;
        break;
      case "ArrowUp":
        cameraRef.current.pitch = Math.max(0.25, cameraRef.current.pitch - step);
        break;
      case "ArrowDown":
        cameraRef.current.pitch = Math.min(1.38, cameraRef.current.pitch + step);
        break;
      case "Home":
        resetCamera();
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  return (
    <section className="black-hole-exploration" id="overview" aria-labelledby="exploration-title">
      <div className="exploration-stage">
        <div className="scene-frame">
          <canvas
            ref={canvasRef}
            className="black-hole-canvas"
            aria-label="Interactive three-dimensional schematic of a Schwarzschild black hole with an accretion disk and orbital markers. Drag to orbit. Use arrow keys to rotate and Home to reset."
            aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onLostPointerCapture={handlePointerUp}
            onWheel={(event) => {
              event.preventDefault();
              setZoom((current) => Math.max(0.72, Math.min(1.65, current - event.deltaY * 0.001)));
            }}
          />
          <div className="scene-crosshair" aria-hidden="true" />
          <div className="scene-coordinate scene-coordinate-top">PERSPECTIVE PROJECTION / CANVAS 2D</div>
          <div className="scene-coordinate scene-coordinate-bottom">DRAG TO ORBIT · SCROLL TO ZOOM</div>
          <div className="scene-scale" aria-hidden="true"><span /> EVENT HORIZON</div>
        </div>

        <div className="scene-vignette" aria-hidden="true" />

        <div className="scene-topline">
          <span><i className="scene-live-dot" /> INTERACTIVE MODEL</span>
          <span>SCHWARZSCHILD SPACETIME <b> / </b> CONCEPTUAL VIEW</span>
        </div>

        <div className="exploration-copy">
          <p className="eyebrow"><span className="status-dot" /> AN INTERACTIVE COMPUTATIONAL LABORATORY</p>
          <h1 id="exploration-title">Beyond the <span>event horizon.</span></h1>
          <p className="exploration-description">
            Explore the geometry around a black hole. Orbit the scene, inspect its defining regions, and follow the physics behind each boundary.
          </p>
          <a className="exploration-cta" href="#explore">
            Explore the concepts <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="scene-readout scene-readout-left" aria-label="Reference model: Schwarzschild spacetime">
          <span>REFERENCE MODEL</span>
          <strong>SCHWARZSCHILD</strong>
        </div>
        <div className="scene-readout scene-readout-right" aria-label="Scene controls: pointer, arrow keys, and scroll">
          <span>SCENE INPUT</span>
          <strong>POINTER / ARROWS / SCROLL</strong>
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
        VISUAL MODEL · Canvas 2D perspective projection. The disk particles and lighting are illustrative, not a hydrodynamic simulation or relativistic ray-tracing result. Markers show Schwarzschild reference radii.
      </p>
    </section>
  );
}
