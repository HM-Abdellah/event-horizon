# Phase 0 — Engineering Closeout

**Status: COMPLETED**  
**Verified commit:** `96225424fb044613acfa7461abd5f272fac95c3b`  
**CI run:** [GitHub Actions #47 — success](https://github.com/HM-Abdellah/event-horizon/actions/runs/51655968904)

## Product delivery decisions

- [x] Public repository: https://github.com/HM-Abdellah/event-horizon
- [x] Public static website deployed on GitHub Pages: https://hm-abdellah.github.io/event-horizon/
- [x] GitHub Actions builds and deploys the static site.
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

## Quality and deployment verification

All checks below were completed on the verified commit above:

- [x] Committed `package-lock.json`; CI installs with `npm ci`.
- [x] Dependency audit: `npm audit --audit-level=moderate` reported **0 vulnerabilities**.
- [x] TypeScript strict check passed.
- [x] ESLint passed.
- [x] Unit and component tests: **17 passed** across 3 test files.
- [x] Production build passed with Vite 8.
- [x] Playwright Chromium browser tests: **8 passed**.
- [x] Responsive checks passed at 320, 360, 390, 768, 1024, and 1440 CSS pixels with no horizontal overflow.
- [x] Browser test confirmed changing mass updates the scientific outputs.
- [x] Browser test confirmed invalid input is rejected without stale results.
- [x] GitHub Pages deployment succeeded from the same verified commit.

## Explicit non-goals for Phase 0

The following are intentionally not required to close Phase 0:

- Runtime Python/FastAPI backend.
- Database or user accounts.
- Plotly or Three.js before a feature requires them.
- Kerr geometry or relativistic ray tracing.
- Quantum-gravity research implementation.
- A custom domain or paid hosting.

## Phase 1 entry decision

**Phase 0 is closed.** The project has a reproducible development setup, documented architecture and scientific conventions, a working first scientific feature, responsive browser verification, dependency auditing, and a successful public deployment.

The next phase is **Phase 1 — The Black Hole Experience**: expand the product with black-hole anatomy, scientific explanations, and a coherent Schwarzschild exploration experience.
