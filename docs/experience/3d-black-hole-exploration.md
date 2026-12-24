# Interactive 3D Black-Hole Exploration

**Status:** First implementation in progress.  
**Product role:** The primary interactive entry point for EVENT HORIZON.

## Experience goal

Visitors should be able to explore a black-hole scene before engaging with equations or numerical readouts. The scene is a navigable visual environment, not a decorative hero image.

## First implementation

- A self-contained canvas renderer projects deterministic 3D scene coordinates into a responsive 2D canvas.
- Visitors can orbit the camera by dragging, zoom with the wheel or range control, pause/resume automatic camera orbit, toggle orbital markers, and reset the view.
- Region selectors explain the event horizon, photon sphere, Schwarzschild ISCO, and accretion disk.
- The scene adapts to its container and caps device pixel ratio to limit mobile rendering cost.
- Reduced-motion preference disables automatic camera rotation.
- No runtime service, external visualization dependency, account, or API key is required.

## Scientific and visual boundaries

- The selected reference model is a non-rotating Schwarzschild black hole.
- The horizon radius is normalized to (r_s); the photon-sphere marker is at (1.5r_s), and the massive-particle ISCO marker is at (3r_s).
- The disk particle field, lighting, and black-hole shading are illustrative art direction. They are not a hydrodynamic accretion-disk model, a numerical solution of null geodesics, or relativistic ray tracing.
- The orbit markers are reference radii, not rendered particle trajectories.
- The renderer must never be described as a physical simulation.

## Interaction and accessibility

- Pointer dragging supports mouse, touch, and pen through Pointer Events.
- Keyboard-operable buttons expose scene toggles and region selection.
- The selected region is announced through a polite live region.
- Canvas has an accessible description; essential explanations are available as HTML, not painted into the canvas.
- Reduced-motion preference disables automatic camera movement.
- Mobile layout stacks controls and explanatory content.

## Next validation

- Run TypeScript, ESLint, unit/component tests, production build, and Playwright in CI.
- Manually inspect the deployed scene on a narrow phone and desktop.
- Verify pointer orbit, zoom, reduced motion, and keyboard-only operation.
- Tune visual quality and performance only from measured browser behavior.
