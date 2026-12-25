# Product Roadmap

This roadmap describes intended product capabilities, not fixed delivery dates. Scope may change as scientific and engineering requirements are validated.

## Phase 0 — Project Foundation

**Status: Completed.** See [Phase 0 Engineering Closeout](phase-0-closeout.md) for the verified acceptance results.

- Public repository and development workflow.
- Static-first application architecture and GitHub Pages deployment.
- Hybrid frontend structure and shared design tokens.
- Scientific Core conventions and first validated model.
- Responsive behavior and automated browser checks.
- Dependency audit, reproducible npm installs, CI quality gates, and project documentation.

## Phase 1 — The Black Hole Experience

**Status: Completed — functional acceptance closed on 2026-12-24.** See [Phase 1 Acceptance Review and Closeout](phase-1-acceptance-review.md).

- [x] Public main website and responsive primary navigation.
- [x] Black Hole Introduction: definition, observational evidence, formation pathways, and explicit scientific uncertainties.
- [x] Black Hole Anatomy: event horizon, photon sphere, ISCO, classical singularity, and accretion-disk distinction.
- [x] Scientifically specified radial schematic with Schwarzschild radius ratios.
- [x] Schwarzschild Explorer integrated into the same experience.
- [x] Connected learning sequence from Introduction → Anatomy → Schwarzschild Explorer.
- [x] Responsive browser coverage and component tests for the anatomy and introduction sections.
- [x] Source-level review of content, navigation, responsive implementation, and accessibility foundations; keyboard skip navigation added.
- [x] Phase 1 acceptance review documented.
- [x] Automated pipeline and GitHub Pages deployment passed in Actions run #68.
- [x] Project owner confirmed basic functional use on phone and desktop, including phone portrait/landscape orientation.
- [ ] Deferred follow-up: complete keyboard-only and screen-reader verification. No full WCAG conformance claim is made.

## Phase 1.1 — Immersive Exploration Experience

**Status: Initial implementation created; automated and manual acceptance pending.** See [the 3D exploration experience specification](experience/3d-black-hole-exploration.md).

- [x] Make an interactive black-hole scene the primary entry point.
- [x] Add pointer-driven camera orbit, zoom, automatic orbit toggle, and reset.
- [x] Add selectable Schwarzschild regions with explanatory content and reference radii.
- [x] Add a responsive canvas renderer, reduced-motion handling, and mobile-oriented control layout.
- [x] Document the rendering method and explicitly distinguish visual illustration from physical simulation.
- [ ] Verify TypeScript, ESLint, unit/component tests, production build, and Playwright in CI.
- [ ] Manually inspect the scene and interactions on phone and desktop, including keyboard and reduced-motion behavior.

## Phase 1.2 — Cinematic Observatory Visual Refresh

**Status: First implementation created; CI and manual visual acceptance pending.** See [Visual Direction](design/visual-direction.md).

- [x] Define a distinct Cinematic Observatory direction informed by MotionSites references without copying their page templates.
- [x] Recompose the opening scene around the interactive black-hole visual with a floating navigation and compact instrument panel.
- [x] Establish shared palette tokens, typography roles, responsive composition, and reduced-motion behavior.
- [x] Keep the Canvas 2D rendering method and scientific limitations explicit in the interface.
- [ ] Verify CI, responsive layouts, keyboard focus, and reduced-motion behavior.
- [ ] Manually inspect the experience on a real phone and desktop before closing this visual phase.


## Phase 2 — Interactive Physics Laboratory

**Status: In progress — first Photon Sphere Experiment implemented, automated-tested, and deployed.** See [Phase 2 Engineering Plan](phase-2-plan.md).

- [x] Review the Schwarzschild null-geodesic effective potential and derive the photon-sphere critical impact parameter.
- [x] Document the photon-sphere experiment's equations, assumptions, input domain, floating-point boundary behavior, reference case, and sources in [its scientific specification](scientific/schwarzschild-photon-sphere-experiment.md).
- [x] Implement pure Scientific Core calculations, typed results, and domain validation for capture/critical/scattering classification.
- [x] Add unit tests for reference values, scaling, threshold behavior, invalid inputs, and mass-independent classification.
- [x] Build the responsive Photon Sphere Experiment UI with mass and dimensionless impact-parameter controls; no synthetic photon paths are presented.
- [x] Add component and responsive browser coverage for the new experiment.
- [x] Verify dependency audit, TypeScript, ESLint, unit/component tests, production build, Playwright, artifact upload, and GitHub Pages deployment for the combined Phase 2 experience in [Actions run #100](https://github.com/HM-Abdellah/event-horizon/actions/runs/51663213412).
- [x] Add a computed SVG graph to the weak-field lensing experiment, with live selected-input marker, logarithmic axes, and an accessible reference table.
- [x] Add a separately scoped weak-field gravitational-lensing Scientific Core model and responsive experiment UI, with explicit approximation limits.
- [ ] Complete the broader Phase 2 acceptance review, including manual accessibility verification of new experiment controls and outputs.

## Phase 3 — Relativistic Simulation

- Geodesic equations and numerical integration.
- Photon trajectories and initial conditions.
- Coordinate-system documentation and numerical error analysis.
- 2D and, where justified, 3D visualization.

## Phase 4 — Advanced Black-Hole Physics

- Kerr black-hole model.
- Rotating black-hole phenomena.
- Thermodynamic models.
- Explicit assumptions and validation for each feature.

## Phase 5 — Cosmic Observatory

- Carefully attributed astronomical imagery and datasets.
- Observational data exploration.
- Theory-versus-observation context.

## Phase 6 — Quantum Black-Hole Research Lab

- Literature review and reproduction of selected published models.
- Loop Quantum Gravity and non-extensive thermodynamics topics.
- Reproducible calculations and comparisons with source publications.

## Phase 7 — Open-Science Maturity

- Performance and scientific benchmarks.
- Reproducible experiment configurations.
- Documentation, accessibility, and contribution workflows.
- Deployment monitoring and maintenance.
