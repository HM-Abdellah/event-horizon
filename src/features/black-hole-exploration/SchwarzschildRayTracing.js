import * as THREE from "three";

const SCHWARZSCHILD_RADIUS = 1;
const PHOTON_SPHERE_RADIUS = 1.5;
const CRITICAL_IMPACT_PARAMETER = (3 * Math.sqrt(3)) / 2;
const DISK_INNER_RADIUS = 3.08;
const DISK_OUTER_RADIUS = 6.15;

const VERTEX_SHADER = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform vec3 uCameraPosition;
  uniform vec3 uCameraRight;
  uniform vec3 uCameraUp;
  uniform vec3 uCameraForward;
  uniform float uAspect;
  uniform float uTanHalfFov;
  uniform float uTime;
  uniform float uDiskRotation;
  uniform float uEnabled;
  uniform float uMaxSteps;
  uniform float uStepScale;

  const float RS = 1.0;
  const float DISK_INNER = 3.08;
  const float DISK_OUTER = 6.15;
  const float B_CRITICAL = 2.59807621135;
  const float PHI_STEP_FAR = 0.025;
  const float PHI_STEP_NEAR = 0.0125;

  vec2 geodesicDerivative(vec2 state) {
    float u = state.x;
    float du = state.y;
    return vec2(du, 1.5 * RS * u * u - u);
  }

  vec2 integrateNullGeodesic(vec2 state, float h) {
    vec2 k1 = geodesicDerivative(state);
    vec2 k2 = geodesicDerivative(state + 0.5 * h * k1);
    vec2 k3 = geodesicDerivative(state + 0.5 * h * k2);
    vec2 k4 = geodesicDerivative(state + h * k3);
    return state + (h / 6.0) * (k1 + 2.0 * k2 + 2.0 * k3 + k4);
  }

  float hash21(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int octave = 0; octave < 4; octave++) {
      value += amplitude * valueNoise(p);
      p = mat2(1.62, 1.18, -1.18, 1.62) * p;
      amplitude *= 0.5;
    }
    return value;
  }

  vec3 sampleStarField(vec3 direction) {
    vec2 skyUv = vec2(
      atan(direction.z, direction.x) / 6.28318530718 + 0.5,
      asin(clamp(direction.y, -1.0, 1.0)) / 3.14159265359 + 0.5
    );
    vec2 grid = skyUv * vec2(820.0, 410.0);
    vec2 cell = floor(grid);
    vec2 local = fract(grid) - 0.5;
    float seed = hash21(cell);
    vec2 offset = vec2(hash21(cell + 13.7), hash21(cell + 71.3)) - 0.5;
    float radius = mix(0.012, 0.032, hash21(cell + 8.1));
    float distanceToStar = length(local - offset * 0.72);
    float star = (1.0 - smoothstep(radius * 0.25, radius, distanceToStar))
      * step(0.986, seed);
    float warm = hash21(cell + 5.4);
    vec3 starColor = mix(
      vec3(0.52, 0.69, 1.0),
      vec3(1.0, 0.68, 0.39),
      smoothstep(0.66, 0.98, warm)
    );
    float nebula = fbm(skyUv * vec2(32.0, 17.0));
    vec3 sky = vec3(0.002, 0.003, 0.008)
      + vec3(0.009, 0.016, 0.034) * pow(nebula, 3.0);
    return sky + starColor * star * mix(0.55, 1.45, warm);
  }

  vec3 sampleAccretionDisk(vec3 hitPoint, float radius, vec3 cameraPosition, float time) {
    float angle = atan(hitPoint.z, hitPoint.x) - uDiskRotation;
    // Newtonian zero-torque thin-disk flux profile, normalized to its peak.
    // Relativistic transfer is handled separately by the redshift / Doppler factors below.
    float peakRadius = DISK_INNER * 1.36;
    float peakFlux = pow(DISK_INNER / peakRadius, 3.0)
      * (1.0 - sqrt(DISK_INNER / peakRadius));
    float localFlux = pow(DISK_INNER / radius, 3.0)
      * max(1.0 - sqrt(DISK_INNER / radius), 0.0);
    float radialHeat = pow(clamp(localFlux / max(peakFlux, 0.0001), 0.0, 1.0), 0.25);
    float turbulence = fbm(vec2(angle * 8.0 + time * 0.12, log(radius) * 13.0 - time * 0.22));
    float filaments = fbm(vec2(angle * 22.0 - time * 0.28, radius * 5.0 + time * 0.08));
    float spiralPhase = angle * 7.0 - log(radius) * 11.0 - time * 0.48;
    float spiralArms = 0.5 + 0.5 * sin(spiralPhase + turbulence * 2.8);
    float hotSpots = pow(max(0.0, sin(angle * 19.0 + radius * 3.8 - time * 0.72)), 8.0);
    float density = 0.48 + turbulence * 0.28 + filaments * 0.18 + spiralArms * 0.16 + hotSpots * 0.28;

    vec3 outerRed = vec3(0.34, 0.025, 0.006);
    vec3 heatedOrange = vec3(1.12, 0.19, 0.025);
    vec3 innerWhite = vec3(1.8, 1.13, 0.63);
    vec3 thermalColor = mix(outerRed, heatedOrange, pow(radialHeat, 0.68));
    thermalColor = mix(
      thermalColor,
      innerWhite,
      smoothstep(0.72, 1.0, radialHeat) * (0.58 + turbulence * 0.22)
    );

    vec3 toObserver = normalize(cameraPosition - hitPoint);
    vec3 orbitalDirection = normalize(vec3(-hitPoint.z, 0.0, hitPoint.x));
    float orbitalSpeed = sqrt(0.5 / max(radius - RS, 0.25));
    orbitalSpeed = min(orbitalSpeed, 0.78);
    float gamma = inversesqrt(max(1.0 - orbitalSpeed * orbitalSpeed, 0.12));
    float doppler = 1.0 / max(
      gamma * (1.0 - orbitalSpeed * dot(orbitalDirection, toObserver)),
      0.18
    );
    float gravitationalRedshift = sqrt(max(1.0 - RS / radius, 0.05));
    float relativisticBrightness = clamp(
      pow(gravitationalRedshift * doppler, 3.0),
      0.08,
      3.4
    );

    float edge = smoothstep(DISK_INNER, DISK_INNER + 0.12, radius)
      * (1.0 - smoothstep(DISK_OUTER - 0.48, DISK_OUTER, radius));
    float intensity = density * relativisticBrightness * edge;
    return thermalColor * intensity;
  }

  void main() {
    if (uEnabled < 0.5) discard;

    vec2 ndc = vUv * 2.0 - 1.0;
    vec3 rayDirection = normalize(
      uCameraForward
      + uCameraRight * (ndc.x * uAspect * uTanHalfFov)
      + uCameraUp * (ndc.y * uTanHalfFov)
    );

    float cameraRadius = length(uCameraPosition);
    vec3 radialDirection = normalize(uCameraPosition);
    float radialComponent = dot(rayDirection, radialDirection);

    // Only trace rays that travel inward and pass close enough to the hole.
    if (radialComponent >= -0.015) discard;

    vec3 tangentialComponent = rayDirection - radialComponent * radialDirection;
    float tangentialLength = length(tangentialComponent);
    float metricFactor = sqrt(max(1.0 - RS / cameraRadius, 0.001));
    float impactParameter = cameraRadius * tangentialLength / metricFactor;

    if (impactParameter > 11.5) discard;

    if (tangentialLength < 0.00001) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }

    vec3 orbitalPlaneTangent = tangentialComponent / tangentialLength;
    float inverseRadius = 1.0 / cameraRadius;
    float radialPotential = max(
      1.0 / (impactParameter * impactParameter)
        - inverseRadius * inverseRadius
        + RS * inverseRadius * inverseRadius * inverseRadius,
      0.0
    );

    vec2 state = vec2(inverseRadius, sqrt(radialPotential));
    float phi = 0.0;
    float previousPhi = 0.0;
    float previousInverseRadius = state.x;
    float previousPlaneY = radialDirection.y;
    bool captured = false;
    bool diskHit = false;
    bool escaped = false;
    vec3 diskPoint = vec3(0.0);
    float diskRadius = 0.0;

    // Schwarzschild null orbit equation:
    // d²u/dφ² + u = 3 r_s u² / 2, where u = 1/r.
    for (int stepIndex = 0; stepIndex < 1024; stepIndex++) {
      if (float(stepIndex) >= uMaxSteps) break;
      float phiStep = (state.x > 0.35 ? PHI_STEP_NEAR : PHI_STEP_FAR) * uStepScale;
      state = integrateNullGeodesic(state, phiStep);
      phi += phiStep;

      if (state.x >= 0.9995) {
        captured = true;
        break;
      }

      if (state.x <= 0.00085 && state.y < 0.0 && phi > 0.1) {
        escaped = true;
        break;
      }

      vec3 orbitDirection = radialDirection * cos(phi)
        + orbitalPlaneTangent * sin(phi);
      float currentPlaneY = orbitDirection.y;

      if (previousPlaneY * currentPlaneY <= 0.0 && phi > 0.03) {
        float crossingFraction = clamp(
          abs(previousPlaneY) / (abs(previousPlaneY) + abs(currentPlaneY) + 0.000001),
          0.0,
          1.0
        );
        float hitInverseRadius = mix(previousInverseRadius, state.x, crossingFraction);
        float hitPhi = mix(previousPhi, phi, crossingFraction);
        float hitRadius = 1.0 / max(hitInverseRadius, 0.0001);
        vec3 hitDirection = radialDirection * cos(hitPhi)
          + orbitalPlaneTangent * sin(hitPhi);
        vec3 candidatePoint = hitDirection * hitRadius;

        if (hitRadius >= DISK_INNER && hitRadius <= DISK_OUTER) {
          diskHit = true;
          diskPoint = candidatePoint;
          diskRadius = hitRadius;
          break;
        }
      }

      previousPlaneY = currentPlaneY;
      previousInverseRadius = state.x;
      previousPhi = phi;

      if (state.x < 0.0) {
        escaped = true;
        break;
      }
    }

    if (diskHit) {
      vec3 emission = sampleAccretionDisk(diskPoint, diskRadius, uCameraPosition, uTime);
      gl_FragColor = vec4(clamp(emission, 0.0, 2.8), 1.0);
      return;
    }

    if (captured) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }

    vec3 outgoingDirection = normalize(
      radialDirection * cos(phi) + orbitalPlaneTangent * sin(phi)
    );
    vec3 background = sampleStarField(outgoingDirection);

    float ringDistance = abs(impactParameter - B_CRITICAL);
    float photonRing = exp(-pow(ringDistance / 0.065, 2.0));
    vec3 photonRingColor = vec3(1.0, 0.54, 0.23) * photonRing * 0.95;
    float higherOrderGlow = escaped ? 0.0 : 0.28;
    gl_FragColor = vec4(clamp(background + photonRingColor + higherOrderGlow, 0.0, 2.8), 1.0);
  }
`;

export function createSchwarzschildRayTracingPass(camera, scene) {
  const uniforms = {
    uCameraPosition: { value: new THREE.Vector3() },
    uCameraRight: { value: new THREE.Vector3(1, 0, 0) },
    uCameraUp: { value: new THREE.Vector3(0, 1, 0) },
    uCameraForward: { value: new THREE.Vector3(0, 0, -1) },
    uAspect: { value: 1 },
    uTanHalfFov: { value: Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) },
    uTime: { value: 0 },
    uDiskRotation: { value: 0 },
    uEnabled: { value: 1 },
    uMaxSteps: { value: 1024 },
    uStepScale: { value: 1 },
  };

  const rayMaterial = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });

  // Trace at reduced resolution, then linearly upscale the image over the 3D
  // scene. This caps fragment workload on desktop and mobile GPUs.
  const rayTarget = new THREE.WebGLRenderTarget(1, 1, {
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false,
  });
  rayTarget.texture.generateMipmaps = false;

  const rayScene = new THREE.Scene();
  const rayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  rayCamera.position.z = 1;
  const rayPlane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), rayMaterial);
  rayPlane.frustumCulled = false;
  rayScene.add(rayPlane);

  const compositeMaterial = new THREE.ShaderMaterial({
    uniforms: { uRayTexture: { value: rayTarget.texture } },
    vertexShader: VERTEX_SHADER,
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D uRayTexture;
      void main() {
        gl_FragColor = texture2D(uRayTexture, vUv);
      }
    `,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });

  const compositePlane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), compositeMaterial);
  compositePlane.name = "Schwarzschild ray-traced image composite";
  compositePlane.visible = true;
  let enabled = true;
  compositePlane.frustumCulled = false;
  compositePlane.renderOrder = 1000;
  const planeDistance = 0.5;
  compositePlane.position.set(0, 0, -planeDistance);
  camera.add(compositePlane);
  scene.add(camera);

  function resize(width, height, pixelRatio = 1) {
    const aspect = width / Math.max(height, 1);
    uniforms.uAspect.value = aspect;
    uniforms.uMaxSteps.value = width < 640 ? 512 : 1024;
    uniforms.uStepScale.value = width < 640 ? 1.6 : 1;

    // Keep aspect ratio and cap the mobile target more aggressively to
    // preserve frame time on phone GPUs.
    const isNarrowViewport = width < 640;
    const targetMaxWidth = isNarrowViewport ? 320 : 560;
    const targetMaxHeight = isNarrowViewport ? 240 : 315;
    const requestedScale = (isNarrowViewport ? 0.45 : 0.4) * pixelRatio;
    const scale = Math.min(
      requestedScale,
      targetMaxWidth / width,
      targetMaxHeight / Math.max(height, 1),
    );
    rayTarget.setSize(
      Math.max(1, Math.round(width * scale)),
      Math.max(1, Math.round(height * scale)),
    );

    compositePlane.scale.set(
      planeDistance * uniforms.uTanHalfFov.value * aspect,
      planeDistance * uniforms.uTanHalfFov.value,
      1,
    );
  }

  function update(time, diskRotation) {
    camera.updateMatrixWorld(true);
    uniforms.uCameraPosition.value.setFromMatrixPosition(camera.matrixWorld);
    uniforms.uCameraRight.value.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    uniforms.uCameraUp.value.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
    uniforms.uCameraForward.value.setFromMatrixColumn(camera.matrixWorld, 2).negate().normalize();
    uniforms.uTime.value = time / 1000;
    uniforms.uDiskRotation.value = diskRotation;
  }

  return {
    resize,
    update,
    render(renderer) {
      if (!enabled) return;

      const previousTarget = renderer.getRenderTarget();
      const previousClearColor = renderer.getClearColor(new THREE.Color());
      const previousClearAlpha = renderer.getClearAlpha();

      try {
        renderer.setRenderTarget(rayTarget);
        renderer.setClearColor(0x000000, 0);
        renderer.clear(true, true, true);
        renderer.render(rayScene, rayCamera);
      } finally {
        renderer.setRenderTarget(previousTarget);
        renderer.setClearColor(previousClearColor, previousClearAlpha);
      }
    },
    setEnabled(nextEnabled) {
      enabled = Boolean(nextEnabled);
      uniforms.uEnabled.value = enabled ? 1 : 0;
      compositePlane.visible = enabled;
    },
    dispose() {
      camera.remove(compositePlane);
      compositePlane.geometry.dispose();
      compositeMaterial.dispose();
      rayPlane.geometry.dispose();
      rayMaterial.dispose();
      rayTarget.dispose();
    },
    diagnostics: Object.freeze({
      solver: "Schwarzschild null-geodesic RK4",
      criticalImpactParameter: CRITICAL_IMPACT_PARAMETER,
      photonSphereRadius: PHOTON_SPHERE_RADIUS,
      schwarzschildRadius: SCHWARZSCHILD_RADIUS,
    }),
  };
}
