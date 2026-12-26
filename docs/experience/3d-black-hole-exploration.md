# Interactive 3D Black-Hole Exploration

**Status:** Three.js / WebGL 2 is deployed; Schwarzschild ray-tracing upgrade is in development.  
**Product role:** The primary interactive entry point for EVENT HORIZON.

## Experience goal

Visitors should be able to enter a navigable three-dimensional black-hole environment before engaging with equations or numerical readouts. The scene should feel like a 3D observatory, not a perspective drawing on a 2D canvas.

## Renderer and scene composition

- Three.js r188 uses WebGL 2 through `WebGLRenderer`.
- A real `PerspectiveCamera` and `OrbitControls` provide orbit, damping, zoom, touch gestures, and a constrained camera distance.
- The event horizon is represented by a dark 3D sphere with a restrained surrounding glow.
- A star field is distributed through a three-dimensional shell around the scene.
- The accretion disk is a thick annular 3D mesh with a central cavity, an animated procedural GPU shader, and a point-particle layer.
- Reference geometry marks the event horizon, photon sphere, Schwarzschild ISCO, and an illustrative disk reference radius.
- The renderer is dynamically imported and exposes a clean failure state when WebGL 2 cannot initialize.
- Unsupported devices receive a labelled static schematic; the UI does not claim that an interactive 3D renderer is active.

## Controls

- Pointer drag and touch gestures orbit the camera.
- Scroll / pinch and the range control adjust camera distance.
- Auto-orbit can be paused or resumed.
- Reference-radius markers can be shown or hidden.
- Region selection updates the highlighted 3D reference geometry and the explanatory HTML panel.
- Arrow keys rotate the camera; Home restores the default view.
- Device pixel ratio is capped to avoid unnecessarily expensive mobile rendering.
- Reduced-motion preference disables auto-rotation by default.

## Schwarzschild reference values

The selected reference model is a non-rotating Schwarzschild black hole:
- Event horizon: (r_s).
- Photon sphere: (1.5r_s).
- Massive-particle ISCO: (3r_s).
- Accretion-disk illustrative reference ring: (3.8r_s).

## Scientific and visual boundaries

This is a real-time 3D Schwarzschild ray-tracing visualization, not a complete astrophysical simulation.

- A GPU shader integrates the Schwarzschild null-orbit equation backward from the camera using adaptive-step RK4.
- Rays are classified by their numerical path: capture, escape, or near-critical winding around the photon sphere.
- The rendered image includes the capture shadow, a procedurally sampled lensed star field, and disk intersections along curved rays.
- Disk intensity includes simplified gravitational redshift and relativistic Doppler weighting.
- The disk radial emissivity follows a simplified Newtonian zero-torque thin-disk profile; turbulent filaments and hot spots are procedural.
- The emitting gas pattern is not produced by solving fluid or plasma equations.
- No GRMHD, full radiative-transfer calculation, Kerr spin, or magnetic-field evolution is included.
- Reference-radius markers remain educational overlays, not material trajectories.

An independent TypeScript reference solver is unit-tested for capture below the critical impact parameter, escape above it, strong bending, and the critical orbit. The GPU integrator mirrors the same orbit equation; shader image quality and mobile performance still require real-device acceptance. The scene must not be described as a complete black-hole physics simulation.

## Accessibility and lifecycle

- Essential explanations remain in HTML, not painted into the WebGL canvas.
- Buttons, range control, and region selectors remain keyboard-operable.
- The scene canvas has an accessible label, keyboard shortcuts, and visible focus.
- The renderer uses a ResizeObserver to keep the camera aspect ratio and viewport dimensions synchronized.
- Scene geometry, materials, controls, animation loop, observer, and renderer are disposed when the component unmounts.
- Reduced-motion preference disables automatic camera orbit.
- The UI shows a labelled static schematic if WebGL 2 is unavailable.

## Acceptance still required

- TypeScript, ESLint, dependency audit, scientific unit tests, component tests, production build, and Playwright CI.
- Confirm the ray-tracing shader compiles and runs in WebGL 2 under Chromium.
- Manual phone and desktop inspection, especially Android GPU performance, memory, temperature, touch gestures, and orientation changes.
- Verify that the mobile title and 3D viewport remain in separate layout rows at narrow widths.
- Keyboard-only and reduced-motion checks.
- No full accessibility-conformance claim until screen-reader testing is performed.
