# Visual Direction

**Direction:** Cinematic Observatory — a research instrument with the atmosphere of deep space.  
**Status:** Base WebGL 2 / Three.js observatory is deployed; the Schwarzschild ray-tracing and strict mobile-layout upgrade is in automated validation.

## Product feeling

EVENT HORIZON should feel like an observatory built for curious people: immersive enough to invite exploration, disciplined enough to earn trust. The experience borrows the compositional confidence and motion restraint of high-end cinematic web design, but its identity is specific to black-hole physics.

Three design references inform the direction:
- **AXON:** dark research-interface composition, purposeful mono labels, and a central visual field.
- **Mossline / Cinematic Scroll:** scene-led storytelling and a sense of travelling through a subject.
- **Facet Glass:** restrained material depth and responsive interaction, used selectively rather than as a full-page glass effect.

These are references for design decisions, not templates to copy. Existing React, TypeScript, Vite, Scientific Core, and test architecture remain authoritative.

## Experience principles

1. **The phenomenon is the hero.** A real-time 3D black-hole scene leads the first viewport; copy and controls sit around it instead of competing for equal attention.
2. **One clear visual signature.** Deep negative space, a large typographic statement, sparse scientific HUD elements, and a warm/cool contrast.
3. **Progressive disclosure.** The first screen invites exploration. Model controls and explanatory region details sit in a compact instrument panel directly below the scene.
4. **Motion has a job.** Camera movement communicates orientation; selection highlights a reference region; transitions provide hierarchy. No decorative animation is allowed to obscure controls or content.
5. **The mobile experience is a designed composition.** The scene remains central, explanatory copy moves above the visual centre, and controls reflow into thumb-friendly rows.

## Palette tokens

| Token | Value | Role |
|---|---|---|
| Deep Space | #05070B | Main background |
| Observatory Panel | #0C121B | Panels and surfaces |
| Raised Panel | #111A25 | Secondary surface |
| Reference Cyan | #72D8E5 | Selected geometry, focus, structural highlights |
| Gravitational Amber | #E4A36A | Main accent, horizon and energy cues |
| Stellar White | #EDF1F6 | Primary type |
| Muted Data | #8995A7 | Secondary type |
| Fine Lines | rgba(161,181,207,.14) | Dividers and boundaries |

Cyan and amber have distinct jobs. Amber is not used as a generic glow, and cyan is not used for every element. Use opacity and spacing for hierarchy before introducing more colours.

## Typography

- Display: Space Grotesk, with system fallbacks; weight 400–500 and tight tracking.
- Body: Inter, with system fallbacks; readable 13–16px body range and generous line-height.
- Instrument labels: IBM Plex Mono, 8–11px, uppercase, tracked, and muted.
- Keep display hierarchy bold through scale and negative space rather than heavy font weights.
- Remote fonts remain optional; all fallback stacks must preserve usable layout.

## Composition

### Opening scene
- Floating glass-like navigation over the scene; it must not obscure content or focus order.
- Full-width dark 3D environment with a subtle HUD grid and carefully controlled vignette.
- Hero copy anchored left on desktop, with the black-hole scene biased right.
- On narrow screens, the copy moves above the visual centre and the black hole is framed below it.
- One primary action leads to the next learning section.
- A discreet model label names the Schwarzschild conceptual view; never claim the scene is a physical ray-tracing result.

### Instrument panel
- Scene controls form one coherent group below the stage.
- Region selection and detail share one surface, with the selected state clearly indicated.
- Controls retain minimum 44px hit areas where practical and visible keyboard focus.
- The panel uses a single dark material, thin border, and consistent radius.

### Learning and laboratory sections
- Continue the same tokens, typography, and divider language.
- Keep data cards calm and functional; do not force every section into a cinematic hero.
- Equations, units, assumptions, validity guidance, and sources take visual priority inside experiments.

## Motion and accessibility

- Entrance motion is brief and one-shot; no perpetual floating blobs, shimmer, or needless looping.
- Keep camera auto-rotation controllable and disabled by default when reduced motion is requested.
- Preserve keyboard camera rotation and Home reset.
- Use semantic headings, labels, and live region updates for selected scientific regions.
- Maintain visible focus and contrast. Never rely on colour alone to communicate the selected region.
- At 320px and above, no horizontal overflow. Test 320, 360, 390, 768, 1024, and 1440px.
- Reduced-motion mode removes non-essential animation and transitions.
- If WebGL 2 is unavailable, show a labelled static schematic rather than implying that a 3D renderer is active.

## Rendering and scientific honesty

The primary experience uses **Three.js r188 with WebGL 2** for the navigable scene: real meshes, a perspective camera, depth-buffered geometry, 3D star-field cues, and orbit controls. A camera-derived GPU pass now integrates Schwarzschild null-geodesic paths, classifies capture and escape, detects equatorial disk crossings, and composites a lensed background and disk image over the 3D scene.

The renderer is a **Schwarzschild ray-tracing visualization**, not a complete general-relativistic astrophysics simulation:
- Event horizon: 1.0 Schwarzschild radius.
- Photon sphere: 1.5 Schwarzschild radii.
- ISCO for massive test particles: 3.0 Schwarzschild radii.
- The prescribed disk is a thin emitting annulus with a simplified Newtonian zero-torque radial emissivity.
- Gravitational redshift and Doppler-brightness factors are simplified approximations, not full relativistic radiative transfer.
- Disk filaments, hot spots, stars, and nebula are procedural; no hydrodynamics or GRMHD is solved.
- Kerr spin, frame dragging, magnetic fields, and self-consistent plasma physics are not included.
- A separate TypeScript Scientific Core solver tests capture, scattering, strong bending, and the critical orbit. The GPU step policy still requires more convergence and device validation.

Only values produced by documented Scientific Core models may be presented as computed results. Visual shader values must not masquerade as scientific measurements.

## Deferred direction

- Broader GPU-vs-reference convergence tests near the critical impact parameter and across observer inclinations.
- A better documented relativistic disk transfer model and physical emission profile.
- Additional simulation controls for observer inclination, disk parameters, and time progression.
- Kerr spacetime only after the Schwarzschild renderer and its validation suite are mature.
- GRMHD or imported simulation data only when a real physical data pipeline is available.
- GPU optimization based on measured Android and desktop frame time, memory, and thermal behaviour.
