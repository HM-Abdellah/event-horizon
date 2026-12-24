# Phase 2 — Interactive Physics Laboratory

**Status:** The scientific contract for the first experiment is complete; feature implementation has not started.  
**Product objective:** move from reading about black-hole physics to running transparent, scientifically bounded experiments in the browser.

## 1. Product direction

Phase 2 should make the existing Scientific Core directly explorable. A visitor should be able to change a meaningful physical parameter, see the calculated result, understand the equation and assumptions, and distinguish computed output from explanatory artwork.

The laboratory remains a static-first browser application on GitHub Pages. Scientific calculations stay in the framework-independent TypeScript Scientific Core; React owns controls and presentation. Python may be used for offline independent verification, not as a required runtime service.

## 2. First vertical slice — Photon Sphere Experiment

The first feature should extend the current Schwarzschild foundation with a real experiment about photon capture and scattering near the photon sphere.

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

### User experience

The initial experiment should let the visitor:

1. Choose the black-hole mass using the project's documented nominal-solar-mass convention.
2. Change `β` around the critical value.
3. See the computed `r_ph`, `b_crit`, physical impact parameter `b`, and the capture/critical/scattering classification.
4. Inspect the equations, units, assumptions, and explanation of what changes at the threshold.

Use the dimensionless control as the primary experiment parameter. It makes the transition clear without forcing visitors to reason about very different impact-parameter scales for different black-hole masses.

### Visualization boundary

The first version must **not** draw invented photon trajectories or imply that ray tracing has been implemented. A clear schematic or state visualization may show the capture/critical/scattering regime, provided it is labelled as explanatory and does not pretend to be a numerically integrated path.

Computed values and explanatory artwork must be visually distinguishable.

## 3. Subsequent experiment — Weak-field gravitational lensing

After the photon-sphere experiment is scientifically specified and tested, add a separate weak-field lensing experiment.

For a light ray passing a point mass with impact parameter `b`, the leading weak-field deflection angle is:

`α ≈ 4μ/(bc²)`

This is an approximation for a weak gravitational field / small deflection regime. The UI must explain the validity limits and prevent the approximation from being presented as accurate in the strong-field region near the photon sphere.

Strong-field lensing, photon winding, and actual ray trajectories require the geodesic equations and numerical integration planned for Phase 3. Do not quietly extend the weak-field formula into that regime.

## 4. Interactive graphs

Graphs should be introduced when they help answer a physical question, not as decoration.

Initial useful relationships include:

- How `r_ph` and `b_crit` scale with black-hole mass.
- How the dimensionless ratio `β` determines the photon outcome.
- In the lensing experiment, how the weak-field deflection estimate varies with mass and impact parameter within its stated validity range.

Graph requirements:

- Consume calculated Scientific Core output; never duplicate equations inside chart components.
- Label axes, units, and model assumptions.
- Provide an accessible text or tabular equivalent for essential values and trends.
- Resize without clipping on mobile and respect reduced-motion preferences.
- Keep the numerical calculation unchanged when visual rendering adapts to device capability.

No charting dependency is selected in advance. Start with SVG/CSS or the smallest suitable implementation; adopt a library only if concrete requirements justify it.

## 5. Engineering sequence

### Milestone 2.0 — Scientific contract

- [x] Review primary references for the Schwarzschild null-geodesic effective potential and critical impact parameter.
- [x] Write a feature-specific scientific specification with definitions, units, domain, limiting behavior, and source citations.
- [x] Independently cross-check the critical impact parameter using the effective-potential threshold and `b_crit = r_ph / sqrt(f(r_ph))`; calculate the nominal-solar-mass reference case.
- [x] Specify exact critical-boundary classification using a dimensionless input and no arbitrary tolerance band.

### Milestone 2.1 — Photon Sphere Experiment

- [ ] Add pure, typed Scientific Core calculations and domain validation.
- [ ] Add unit tests for formulas, scaling, threshold behavior, invalid inputs, and reference cases.
- [ ] Build the React experiment UI as a feature-owned module.
- [ ] Add responsive, keyboard, focus, reduced-motion, and accessible-output behavior.
- [ ] Add Playwright coverage for the experiment's important user journeys.

### Milestone 2.2 — Graphs and weak-field lensing

- [ ] Add computed-data graphs with accessible equivalents.
- [ ] Specify and implement the weak-field lensing approximation as a separate model.
- [ ] Test dimensional consistency, limiting behavior, and validity boundaries.
- [ ] Explain why the approximation is not a strong-field ray-tracing solution.

### Milestone 2.3 — Phase 2 acceptance

- [ ] Scientific review of every equation, assumption, and displayed unit.
- [ ] Independent reference checks and automated unit/component/browser tests.
- [ ] Manual phone and desktop checks for each new experiment.
- [ ] Keyboard and screen-reader checks for new controls, graph summaries, and computed results.
- [ ] Verify the production build and GitHub Pages deployment.

## 6. Architecture constraints

- Keep equations and domain validation in `src/scientific-core/`, not React components.
- Keep each experiment's controls, presentation, and tests inside its feature folder under `src/features/experiments/`.
- Reuse established physical constants and nominal mass conventions; do not introduce duplicate constants.
- Prefer small pure functions with explicit units and typed results.
- Do not add Three.js, a plotting framework, Web Workers, a backend, or a database before a specific requirement demonstrates the need.
- Preserve the current static hosting constraint: visitors should only need the public website URL.

## 7. Explicitly out of scope for Phase 2

- Numerically integrated photon trajectories and general geodesic solvers — Phase 3.
- Strong-field ray tracing and photon-ring rendering — Phase 3, after numerical validation.
- Kerr/rotating black holes — Phase 4.
- Full 3D cinematic rendering as a substitute for physical modelling.
- Runtime Python or server infrastructure.

## 8. Definition of done

Phase 2 is complete only when the promised experiments are implemented, their equations and validity regimes are documented, calculations are independently checked, automated tests pass, and the new interactions have responsive and accessibility verification. A visually impressive graph or animation alone is not evidence that a scientific experiment is complete.
