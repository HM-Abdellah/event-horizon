# Phase 0 — Engineering Closeout

**Purpose:** Record the concrete acceptance gate for moving from project foundation into Phase 1.

## Product delivery decisions

- [x] Public repository: https://github.com/HM-Abdellah/event-horizon
- [x] Static public website: https://hm-abdellah.github.io/event-horizon/
- [x] GitHub Pages is deployed through GitHub Actions.
- [x] Visitors do not need to clone the repository, install tools, sign in, or configure a backend.
- [x] The initial product has no required runtime server, database, private API key, or paid service.

## Architecture and experience foundation

- [x] React + TypeScript + Vite.
- [x] Feature-oriented Hybrid Architecture.
- [x] Framework-independent TypeScript Scientific Core.
- [x] Shared CSS design tokens.
- [x] Cinematic Space × Futuristic Observatory visual direction.
- [x] Mobile navigation remains available at narrow widths.
- [x] Desktop, tablet, and mobile are explicit product targets.
- [x] Reduced-motion preference is respected.
- [x] Current UI distinguishes a schematic illustration from a physical simulation.

## Scientific foundation

- [x] SI-unit outputs for the current model.
- [x] Explicit nominal-solar-mass input convention through the IAU nominal solar mass parameter.
- [x] Schwarzschild radius, photon-sphere radius, and semiclassical Hawking temperature.
- [x] Model assumptions, equations, reference case, limitations, and sources documented.
- [x] Invalid and non-finite inputs rejected.
- [x] Unit, reference-value, scaling, and model-domain tests added.

## Quality and deployment gate

The final Phase 0 gate is complete only when the current `main` commit satisfies all of the following:

- [ ] Dependency audit has no moderate, high, or critical advisories.
- [ ] TypeScript check passes.
- [ ] ESLint passes.
- [ ] Unit and component test suite passes.
- [ ] Production build passes.
- [ ] Playwright browser tests pass at 320, 360, 390, 768, 1024, and 1440 CSS pixels.
- [ ] Browser test confirms that changing mass updates the scientific outputs.
- [ ] Browser test confirms invalid input is rejected without stale results.
- [ ] GitHub Pages deployment succeeds from the same verified commit.
- [ ] The generated npm lockfile is committed and CI uses `npm ci`.

## Explicit non-goals for Phase 0

The following are not required to close Phase 0 and must not be added merely to make the architecture look more sophisticated:

- Runtime Python/FastAPI backend.
- Database or user accounts.
- Plotly or Three.js before a feature requires them.
- Kerr geometry or relativistic ray tracing.
- Quantum-gravity research implementation.
- A custom domain or paid hosting.

## Phase 1 entry condition

Phase 1 may begin after the current `main` commit passes the complete quality and deployment gate above. Phase 1 then expands the product experience with black-hole anatomy, scientific explanations, and a coherent Schwarzschild exploration flow.
