import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createSchwarzschildRayTracingPass } from "./SchwarzschildRayTracing.js";

const RADII = Object.freeze({ horizon: 1, photonSphere: 1.5, isco: 3, disk: 3.8 });
const COLORS = Object.freeze({
  horizon: 0xe4a36a,
  "photon-sphere": 0x72d8e5,
  isco: 0xb4c3d4,
  disk: 0xe4a36a,
});
const DISK_INNER = 3.08;
const DISK_OUTER = 6.15;

function random(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function createStarField(scene) {
  const count = 1500;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const seed = i + 1;
    const theta = random(seed * 1.73) * Math.PI * 2;
    const vertical = random(seed * 2.91) * 2 - 1;
    const horizontal = Math.sqrt(1 - vertical * vertical);
    const radius = 42 + random(seed * 4.17) * 14;
    positions[i * 3] = radius * horizontal * Math.cos(theta);
    positions[i * 3 + 1] = radius * vertical;
    positions[i * 3 + 2] = radius * horizontal * Math.sin(theta);

    const warmth = random(seed * 5.21);
    const color = new THREE.Color().setHSL(
      warmth > 0.88 ? 0.09 : 0.58,
      warmth > 0.88 ? 0.34 : 0.18,
      0.68 + random(seed * 6.13) * 0.28,
    );
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 0.075,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
  });
  const stars = new THREE.Points(geometry, material);
  stars.frustumCulled = false;
  scene.add(stars);
}

function createDiskParticles() {
  const count = 1150;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const seed = i + 1;
    const radius = DISK_INNER + random(seed * 1.31) * (DISK_OUTER - DISK_INNER);
    const angle = random(seed * 2.17) * Math.PI * 2;
    const height = (random(seed * 3.07) - 0.5) * 0.085;
    const temperature = 1 - (radius - DISK_INNER) / (DISK_OUTER - DISK_INNER);

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = height;
    positions[i * 3 + 2] = Math.sin(angle) * radius;

    const color = new THREE.Color(0xff5a21).lerp(
      new THREE.Color(0xffe1ad),
      Math.pow(temperature, 1.65),
    );
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 0.048,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(geometry, material);
  particles.frustumCulled = false;
  return particles;
}

function createAccretionDisk() {
  const group = new THREE.Group();

  // A thin extruded annulus provides real 3D thickness and a central cavity.
  const shape = new THREE.Shape();
  shape.absarc(0, 0, DISK_OUTER, 0, Math.PI * 2, false);
  const innerHole = new THREE.Path();
  innerHole.absarc(0, 0, DISK_INNER, 0, Math.PI * 2, true);
  shape.holes.push(innerHole);

  const volumeGeometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.095,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    curveSegments: 128,
  });
  volumeGeometry.translate(0, 0, -0.0475);
  volumeGeometry.rotateX(Math.PI / 2);

  const volumeMaterial = new THREE.MeshStandardMaterial({
    color: 0x5e2113,
    emissive: 0x70210a,
    emissiveIntensity: 0.62,
    metalness: 0.18,
    roughness: 0.34,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });
  group.add(new THREE.Mesh(volumeGeometry, volumeMaterial));

  const surfaceGeometry = new THREE.RingGeometry(DISK_INNER, DISK_OUTER, 256, 64);
  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec2 vDiskPosition;
      void main() {
        vDiskPosition = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vDiskPosition;
      void main() {
        float radius = length(vDiskPosition);
        float angle = atan(vDiskPosition.y, vDiskPosition.x);
        float innerFade = smoothstep(3.05, 3.28, radius);
        float outerFade = 1.0 - smoothstep(5.78, 6.15, radius);
        float spiral = 0.5 + 0.5 * sin(angle * 13.0 - uTime * 1.7 + log(max(radius, 0.1)) * 8.0);
        float turbulence = 0.5 + 0.5 * sin(angle * 41.0 + radius * 17.0 - uTime * 2.7)
          * sin(radius * 21.0 - angle * 7.0 + uTime * 0.9);
        float heat = clamp(1.0 - (radius - 3.08) / 3.07, 0.0, 1.0);
        vec3 cool = vec3(0.42, 0.055, 0.016);
        vec3 hot = vec3(1.25, 0.27, 0.045);
        vec3 innerHot = vec3(1.8, 1.02, 0.42);
        vec3 color = mix(cool, hot, smoothstep(0.0, 0.82, heat));
        color = mix(color, innerHot, smoothstep(0.68, 1.0, heat) * (0.2 + turbulence * 0.25));
        float lanes = 0.68 + spiral * 0.32;
        float alpha = (0.18 + turbulence * 0.37) * lanes * innerFade * outerFade;
        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const surface = new THREE.Mesh(surfaceGeometry, surfaceMaterial);
  surface.rotation.x = Math.PI / 2;
  surface.position.y = 0.055;
  group.add(surface);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(5.95, 0.035, 12, 220),
    new THREE.MeshBasicMaterial({
      color: 0xff7a34,
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
    }),
  );
  rim.rotation.x = Math.PI / 2;
  group.add(rim);
  group.add(createDiskParticles());
  group.userData.surfaceMaterial = surfaceMaterial;
  return group;
}

function createRegionMarkers() {
  const group = new THREE.Group();
  const materials = {};

  const horizonMaterial = new THREE.MeshBasicMaterial({
    color: COLORS.horizon,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const horizon = new THREE.Mesh(
    new THREE.TorusGeometry(RADII.horizon + 0.025, 0.012, 8, 160),
    horizonMaterial,
  );
  horizon.rotation.x = Math.PI / 2;
  group.add(horizon);
  materials.horizon = horizonMaterial;

  const photonMaterial = new THREE.MeshBasicMaterial({
    color: COLORS["photon-sphere"],
    wireframe: true,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(RADII.photonSphere, 44, 28),
    photonMaterial,
  ));
  materials["photon-sphere"] = photonMaterial;

  const iscoMaterial = new THREE.MeshBasicMaterial({
    color: COLORS.isco,
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const isco = new THREE.Mesh(
    new THREE.TorusGeometry(RADII.isco, 0.014, 8, 180),
    iscoMaterial,
  );
  isco.rotation.x = Math.PI / 2;
  group.add(isco);
  materials.isco = iscoMaterial;

  const diskMaterial = new THREE.MeshBasicMaterial({
    color: COLORS.disk,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const diskReference = new THREE.Mesh(
    new THREE.TorusGeometry(RADII.disk, 0.012, 8, 180),
    diskMaterial,
  );
  diskReference.rotation.x = Math.PI / 2;
  group.add(diskReference);
  materials.disk = diskMaterial;

  // Keep explanatory guides visible above the ray-traced image when enabled.
  for (const marker of group.children) {
    marker.renderOrder = 1100;
    marker.material.depthTest = false;
  }

  return { group, materials };
}

export function createBlackHoleScene(container, options = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      // Avoid a multisampled default framebuffer: this reduces mobile GPU cost
      // and keeps software WebGL implementations available in automated browsers.
      antialias: false,
      alpha: false,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
    });
  } catch (error) {
    throw new Error("WebGL 2 is unavailable. The 3D scene could not be initialized.", { cause: error });
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.45));
  renderer.setClearColor(0x03060b, 1);

  const canvas = renderer.domElement;
  canvas.className = "black-hole-webgl-canvas";
  canvas.dataset.renderer = "three-webgl2";
  canvas.dataset.engine = "three.js r188";
  canvas.dataset.lensing = "schwarzschild-null-geodesic-rk4";
  canvas.setAttribute("aria-label", "Interactive real-time 3D scene of a Schwarzschild black hole. Drag to orbit, pinch or scroll to zoom, and use arrow keys to rotate. Press Home to reset the camera.");
  canvas.setAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight ArrowUp ArrowDown Home");
  canvas.tabIndex = 0;
  container.replaceChildren(canvas);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03060b);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.enablePan = false;
  controls.minDistance = 7;
  controls.maxDistance = 24;
  controls.minPolarAngle = 0.2;
  controls.maxPolarAngle = Math.PI - 0.2;
  controls.autoRotate = Boolean(options.autoRotate);
  controls.autoRotateSpeed = 0.36;

  const ambient = new THREE.AmbientLight(0x8494ad, 0.5);
  scene.add(ambient);
  const warmLight = new THREE.PointLight(0xff7132, 26, 18, 2);
  warmLight.position.set(-1.5, 1.6, 1.1);
  scene.add(warmLight);
  const coolLight = new THREE.DirectionalLight(0x82b9d8, 1.6);
  coolLight.position.set(-7, 5, -6);
  scene.add(coolLight);

  createStarField(scene);

  const world = new THREE.Group();
  scene.add(world);
  const horizon = new THREE.Mesh(
    new THREE.SphereGeometry(RADII.horizon, 80, 56),
    new THREE.MeshBasicMaterial({ color: 0x010205 }),
  );
  horizon.name = "Schwarzschild event horizon";
  world.add(horizon);

  const horizonGlow = new THREE.Mesh(
    new THREE.SphereGeometry(1.075, 64, 48),
    new THREE.MeshBasicMaterial({
      color: 0x28130f,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  world.add(horizonGlow);

  const diskGroup = createAccretionDisk();
  world.add(diskGroup);
  const { group: markerGroup, materials: markerMaterials } = createRegionMarkers();
  world.add(markerGroup);

  let targetOffset = 0;
  let baseZoom = Number.isFinite(options.zoom) ? options.zoom : 1;
  controls.target.set(targetOffset, 0, 0);
  camera.position.set(targetOffset + 10.6, 7, 13.5);
  camera.lookAt(controls.target);
  const rayTracingPass = createSchwarzschildRayTracingPass(camera, scene);
  rayTracingPass.setEnabled(options.enableLensing !== false);

  function setTargetOffset(nextOffset) {
    if (Math.abs(nextOffset - targetOffset) < 0.001) return;
    const shift = nextOffset - targetOffset;
    targetOffset = nextOffset;
    controls.target.x = targetOffset;
    camera.position.x += shift;
    controls.update();
  }

  function applyZoom(value) {
    baseZoom = THREE.MathUtils.clamp(value, 0.72, 1.65);
    const direction = camera.position.clone().sub(controls.target).normalize();
    const distance = THREE.MathUtils.clamp(16.8 / baseZoom, controls.minDistance, controls.maxDistance);
    camera.position.copy(controls.target).addScaledVector(direction, distance);
    controls.update();
  }

  function resetCamera() {
    controls.target.set(targetOffset, 0, 0);
    camera.position.set(targetOffset + 10.6, 7, 13.5);
    camera.up.set(0, 1, 0);
    camera.lookAt(controls.target);
    controls.update();
    applyZoom(1);
    diskGroup.rotation.set(0, 0, 0);
  }

  function rotateCamera(horizontal, vertical) {
    const offset = camera.position.clone().sub(controls.target);
    if (horizontal !== 0) offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), horizontal);
    if (vertical !== 0) {
      const right = new THREE.Vector3().crossVectors(camera.up, offset).normalize();
      offset.applyAxisAngle(right, vertical);
    }
    camera.position.copy(controls.target).add(offset);
    camera.lookAt(controls.target);
    controls.update();
  }

  function onKeyDown(event) {
    const step = 0.11;
    switch (event.key) {
      case "ArrowLeft": rotateCamera(step, 0); break;
      case "ArrowRight": rotateCamera(-step, 0); break;
      case "ArrowUp": rotateCamera(0, step); break;
      case "ArrowDown": rotateCamera(0, -step); break;
      case "Home": resetCamera(); break;
      default: return;
    }
    event.preventDefault();
  }
  canvas.addEventListener("keydown", onKeyDown);

  function updateSelectedRegion(regionId) {
    const selected = regionId in markerMaterials ? regionId : "photon-sphere";
    for (const [id, material] of Object.entries(markerMaterials)) {
      material.color.setHex(COLORS[id]);
      if (id === "photon-sphere") material.opacity = selected === id ? 0.54 : 0.12;
      else material.opacity = selected === id ? 0.88 : 0.2;
    }
  }
  updateSelectedRegion(options.selectedRegion || "photon-sphere");
  markerGroup.visible = options.showMarkers !== false;

  const resize = () => {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.2 : 1.45);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    rayTracingPass.resize(width, height, pixelRatio);
    setTargetOffset(width >= 760 ? -1.8 : 0);
  };

  let lastTime = 0;
  renderer.setAnimationLoop((time) => {
    const delta = lastTime === 0 ? 0 : Math.min((time - lastTime) / 1000, 0.04);
    lastTime = time;
    if (controls.autoRotate) diskGroup.rotation.y += delta * 0.085;
    diskGroup.userData.surfaceMaterial.uniforms.uTime.value = time / 1000;
    controls.update(delta);
    rayTracingPass.update(time, diskGroup.rotation.y);
    rayTracingPass.render(renderer);
    renderer.render(scene, camera);
  });

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();
  applyZoom(baseZoom);

  let disposed = false;
  return {
    setAutoRotate(enabled) {
      controls.autoRotate = Boolean(enabled);
    },
    setShowMarkers(enabled) {
      markerGroup.visible = Boolean(enabled);
    },
    setSelectedRegion(regionId) {
      updateSelectedRegion(regionId);
    },
    setLensing(enabled) {
      rayTracingPass.setEnabled(enabled);
    },
    setZoom(value) {
      applyZoom(value);
    },
    reset() {
      resetCamera();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      canvas.removeEventListener("keydown", onKeyDown);
      controls.dispose();
      rayTracingPass.dispose();
      scene.traverse((object) => {
        if (!object.isMesh && !object.isPoints) return;
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose();
      });
      renderer.dispose();
      if (canvas.parentElement === container) container.removeChild(canvas);
    },
  };
}
