# Phase 2 — Interactive Physics Laboratory

**Status:** The Schwarzschild parameter explorer, Photon Sphere Experiment, Weak-Field Gravitational Lensing experiment, and a Schwarzschild ray-tracing visualization are deployed inside a dedicated laboratory. The lensing experiment includes a computed SVG graph and accessible reference table. Remaining work is broader Phase 2 acceptance verification and real-device review.  
**Product objective:** move from reading about black-hole physics to running transparent, scientifically bounded experiments in the browser.

## 1. Product direction

Phase 2 makes the existing Scientific Core directly explorable. A visitor changes a meaningful physical parameter, sees the calculated result, understands the equations and assumptions, and can distinguish computed output from explanatory artwork.

The laboratory remains a static-first browser application on GitHub Pages. Scientific calculations stay in the framework-independent TypeScript Scientific Core; React owns controls and presentation. Python may be used for offline independent verification, not as a required runtime service.

## 2. First vertical slice — Photon Sphere Experiment

The scientific contract is documented in [Schwarzschild Photon-Sphere Experiment](scientific/schwarzschild-photon-sphere-experiment.md). It derives the critical threshold from the null-geodesic effective potential, specifies the input domain and floating-point boundary behavior, and provides a reference case.

### Scientific model

The experiment is scoped to an ideal Schwarzschild black hole:

- Static, spherically symmetric, and uncharged.
- Incoming light is represented by null geodesics arriving from the asymptotically flat region.
- No accretion flow, plasma, spin, or external matter is included.

Use the gravitational parameter `μ = GM`. The photon-sphere radius and critical impact parameter are:

- `r_ph = 3μ/c²`
- `b_crit = 3√3 μ/c²`

Define the dimensionless impact parameter:

`β = b / b_crit`

For an incoming photon in this ideal model:

| Regime | Condition | Physical interpretation |
|---|---:|---|
| Capture | `0 < β < 1` | The photon is captured by the black hole. |
| Critical | `β = 1` | The limiting trajectory asymptotically approaches the unstable circular photon orbit. |
| Scattering | `β > 1` | The photon is deflected and returns to the asymptotically flat region. |

The photon sphere is an **unstable** circular null orbit, not a material shell and not a stable place to park a photon.

### Implemented experiment behavior

The Photon Sphere Experiment is implemented and deployed.

It lets visitors select:
1. Black-hole mass in the existing nominal-solar-mass convention.
2. Dimensionless impact parameter `β` around the critical value.

It displays the computed photon-sphere radius, critical impact parameter, selected physical impact parameter, and capture/critical/scattering classification. The outcome is classified from the unrounded dimensionless input; no arbitrary tolerance band is introduced.

The UI explicitly states that it analytically classifies the incoming-photon regime and does not integrate or draw photon trajectories.

### Verification record

GitHub Actions [run #83](https://github.com/HM-Abdellah/event-horizon/actions/runs/51661534877) completed successfully for commit `44b2a21384332771d0a31ae1c6af2cf5899f7eb4`.

- Dependency audit: 0 vulnerabilities.
- TypeScript typecheck: passed.
- ESLint: passed.
- Unit/component tests: 7 test files passed (42 tests total).
- Production build: passed.
- Playwright: 12/12 tests passed, including six responsive widths from 320 to 1440 CSS pixels and capture/critical/scattering interaction.
- GitHub Pages artifact upload: passed.
- GitHub Pages deployment: passed.

## 3. Implemented experiment — Weak-field gravitational lensing

The separate weak-field lensing experiment is implemented in `src/features/experiments/weak-field-lensing/` and its scientific calculation is isolated in `src/scientific-core/black-holes/schwarzschildWeakFieldLensing.ts`. Its scientific contract is documented in [Schwarzschild Weak-Field Lensing](scientific/schwarzschild-weak-field-lensing.md).

For a light ray passing a point mass with impact parameter `b`, the leading weak-field deflection angle is:

`α ≈ 4μ/(bc²)`

This is an approximation for a weak gravitational field / small deflection regime. The UI must explain the validity limits and prevent the approximation from being presented as accurate in the strong-field region near the photon sphere.

Strong-field lensing, photon winding, and actual ray trajectories are not predictions of this weak-field formula. The laboratory contains a separate Schwarzschild null-geodesic ray-tracing visualization; a researcher-facing trajectory experiment with controllable initial conditions and numerical diagnostics remains Phase 3 work. Do not extend the weak-field formula into the strong-field regime.

## 4. Interactive graphs

The weak-field lensing experiment now includes a computed SVG graph that answers a specific physical question: how does the leading-order deflection estimate vary with dimensionless impact parameter? The graph is generated from Scientific Core results, not from a second copy of the equation.

Initial useful relationships include:
- How `r_ph` and `b_crit` scale with black-hole mass.
- How `β` determines the photon outcome.
- In the lensing experiment, how the weak-field deflection estimate varies with mass and impact parameter within its stated validity range.

Graph requirements:
- Consume calculated Scientific Core output; never duplicate equations inside chart components.
- Label axes, units, and model assumptions.
- Provide an accessible text or tabular equivalent for essential values and trends.
- Resize without clipping on mobile and respect reduced-motion preferences.
- Keep numerical calculations unchanged when visual rendering adapts to device capability.

No charting dependency is selected in advance. Start with SVG/CSS or the smallest suitable implementation; adopt a library only if concrete requirements justify it.

## 5. Phase 2 visual experiment — Schwarzschild ray tracing

A dedicated interactive visualization is available at `#black-hole-simulation` inside the laboratory. The page-opening hero is a separate, credited Event Horizon Telescope observation of M87* and does not contain the simulation controls.

The visual experiment uses a camera-derived GPU pass to integrate Schwarzschild null-geodesic paths with classical RK4 and a piecewise variable-step schedule. It renders the capture shadow, curved background, and lensed disk intersections. The schedule uses smaller steps in the near-field region but does not estimate per-ray integration error.

The simulation exposes camera orbit, zoom, lensing enable/disable, reset, and explanatory region selection. Region selection updates HTML descriptions; the renderer intentionally omits concentric radius rings and wireframe guide spheres so the image does not resemble a 3D editor viewport. The accretion-disk emission and transfer weighting remain simplified. This is not GRMHD, full covariant radiative transfer, or a complete astrophysical simulation.

## 6. Engineering sequence

### Milestone 2.0 — Scientific contract

- [x] Review primary references for the Schwarzschild null-geodesic effective potential and critical impact parameter.
- [x] Write a feature-specific scientific specification with definitions, units, domain, limiting behavior, and source citations.
- [x] Independently cross-check the critical impact parameter using the effective-potential threshold and `b_crit = r_ph / sqrt(f(r_ph))`; calculate the nominal-solar-mass reference case.
- [x] Specify exact critical-boundary classification using a dimensionless input and no arbitrary tolerance band.

### Milestone 2.1 — Photon Sphere Experiment

- [x] Add pure, typed Scientific Core calculations and domain validation.
- [x] Add unit tests for formulas, scaling, threshold behavior, invalid inputs, and reference cases.
- [x] Build the React experiment UI as a feature-owned module.
- [x] Add responsive layout, semantic labels, focus styling inherited from the global design system, and accessible outcome announcements.
- [x] Add component tests and Playwright coverage for the experiment's important user journeys.
- [x] Verify dependency audit, typecheck, lint, tests, production build, responsive browser tests, artifact upload, and deployment in Actions run #83.

### Milestone 2.2 — Graphs and weak-field lensing

- [x] Add a computed SVG graph with logarithmic axes, a live selected-input marker, and an accessible reference table.
- [x] Specify and implement the weak-field lensing approximation as a separate Scientific Core model.
- [x] Test reference angles, equivalence of formula forms, mass scaling at fixed dimensionless impact parameter, inverse impact-parameter scaling, invalid inputs, and non-representable outputs.
- [x] Explain the approximation's conservative educational guide and why it is not a strong-field ray-tracing solution.
- [x] Add component and responsive browser coverage for the lensing experiment.

### Milestone 2.3 — Phase 2 acceptance

- [x] Source-level scientific review of the photon-sphere and weak-field lensing equations, assumptions, input domains, and displayed units; the weak-field guide is explicitly labelled as conservative and not a rigorous error bound.
- [x] Add reference and invariant tests plus component and browser tests for both experiments.
- [ ] Manual phone and desktop checks of both experiments, including graph readability and control behavior.
- [ ] Keyboard-only and screen-reader checks for new controls, graph summaries, and computed results.
- [x] Verify dependency audit, TypeScript, ESLint, 59 unit/component tests, production build, 13 Playwright tests, Pages artifact upload, and GitHub Pages deployment in [Actions run #100](https://github.com/HM-Abdellah/event-horizon/actions/runs/51663213412).

## 7. Architecture constraints

- Keep equations and domain validation in `src/scientific-core/`, not React components.
- Keep each experiment's controls, presentation, and tests inside its feature folder under `src/features/experiments/`.
- Reuse established physical constants and nominal mass conventions; do not introduce duplicate constants.
- Prefer small pure functions with explicit units and typed results.
- Do not add Three.js, a plotting framework, Web Workers, a backend, or a database before a specific requirement demonstrates the need.
- Preserve the static hosting constraint: visitors should only need the public website URL.

## 8. Explicitly out of scope for Phase 2

- General-purpose, researcher-controlled geodesic trajectory experiments with user-defined initial conditions and numerical diagnostics — Phase 3.
- Kerr/rotating black holes — Phase 4.
- Full 3D cinematic rendering as a substitute for physical modelling.
- Runtime Python or server infrastructure.

## 9. Definition of done

Phase 2 is complete only when the promised experiments are implemented, their equations and validity regimes are documented, calculations are independently checked, automated tests pass, and the new interactions have responsive and accessibility verification. A visually impressive graph or animation alone is not evidence that a scientific experiment is complete.
