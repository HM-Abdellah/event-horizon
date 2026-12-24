# EVENT HORIZON

**An Interactive Computational Laboratory for Black Hole Physics.**

EVENT HORIZON is a public, browser-based project for exploring black-hole physics through interactive parameters, transparent equations, scientific calculations, and carefully labeled visualizations.

## Live experience

**[Open EVENT HORIZON](https://hm-abdellah.github.io/event-horizon/)**

The website is deployed on GitHub Pages. Visitors can open it directly in a modern browser on desktop, tablet, or mobile. No clone, installation, account, API key, or local server is required.

## Current status

**Phase 0 — Project Foundation: completed.**  
**Phase 1 — The Black Hole Experience: functionally accepted and closed.**  
**Phase 2 — Interactive Physics Laboratory: first Photon Sphere Experiment implemented, tested, and deployed.**

The educational experience includes:

- **Black Hole Introduction** defines a black hole through its event horizon, explains how astronomers study black holes, and distinguishes established stellar-collapse pathways from open questions about supermassive black-hole seeds.
- **Black Hole Anatomy** explains the event horizon, photon sphere, innermost stable circular orbit (ISCO), classical singularity, and the distinction between a black hole and its surrounding accretion disk.
- The anatomy diagram shows the correct Schwarzschild radius ratios and is explicitly labeled as a coordinate schematic, not a perspective rendering or simulation.
- **Schwarzschild Explorer** lets visitors change an idealized black hole's mass and inspect the event-horizon radius, photon-sphere radius, and semiclassical Hawking temperature.
- **Photon Sphere Experiment** lets visitors vary black-hole mass and the dimensionless impact parameter, then inspect the calculated photon-sphere radius, critical impact parameter, selected impact parameter, and capture/critical/scattering classification. It is an analytical classifier, not a photon-trajectory integrator.

The calculations run in the browser through a framework-independent TypeScript Scientific Core. Every diagram states whether it is schematic or computed; no decorative artwork is presented as a physical simulation.

The first Photon Sphere Experiment release passed [GitHub Actions run #83](https://github.com/HM-Abdellah/event-horizon/actions/runs/51661534877): 0 dependency vulnerabilities, TypeScript and ESLint checks, 42 unit/component tests across 7 files, 12/12 Playwright tests, production build, artifact upload, and GitHub Pages deployment.

Phase 1's automated pipeline and GitHub Pages deployment previously passed in [run #68](https://github.com/HM-Abdellah/event-horizon/actions/runs/51659433052). The project owner confirmed basic functional use on phone and desktop. Full keyboard-only and screen-reader verification remains a documented accessibility follow-up; no complete WCAG conformance claim is made.

The Photon Sphere Experiment's equations, assumptions, numerical boundary policy, reference case, and sources are documented in the [scientific specification](docs/scientific/schwarzschild-photon-sphere-experiment.md). Next in Phase 2 are computed-data graphs and a separate, explicitly bounded weak-field gravitational-lensing experiment. See the [Phase 2 Engineering Plan](docs/phase-2-plan.md).

## Technology

- React + TypeScript.
- Vite for development and production builds.
- TypeScript Scientific Core for browser-side calculations.
- Vitest + Testing Library for unit and component tests.
- Playwright for browser-level responsive and interaction tests.
- ESLint for static code analysis.
- GitHub Actions for audit, checks, build, browser tests, and deployment.
- GitHub Pages for static hosting.

Python may be used separately for independent scientific verification. The public website does not require a Python service, database, paid hosting, or private credentials.

## Scientific integrity

Every implemented model must state its physical scope, equations, variables, units, assumptions, numerical limitations, and references. Visual effects must never be presented as computed scientific results unless they are actually produced by the documented model.

The current Schwarzschild models represent an ideal, spherically symmetric, non-rotating, uncharged black hole. Hawking temperature is identified as a semiclassical theoretical result, not a direct observation of an astrophysical black hole.

See the [Black-Hole Introduction notes](docs/scientific/black-hole-introduction.md), [Schwarzschild model specification](docs/scientific/schwarzschild-model.md), and [Photon-Sphere Experiment specification](docs/scientific/schwarzschild-photon-sphere-experiment.md).

## Development

Requirements: Node.js 24 and npm. The committed `package-lock.json` pins the dependency tree for reproducible installs.

```bash
npm ci
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Browser-level responsive tests:

```bash
npx playwright install chromium
npm run test:e2e
```

The GitHub Actions workflow performs the dependency audit, checks, production build, Chromium browser tests, and GitHub Pages deployment on pushes to `main`.

## Architecture and roadmap

- [Application architecture](docs/architecture/architecture.md)
- [Visual direction](docs/design/visual-direction.md)
- [Scientific Core principles](docs/scientific/scientific-core-principles.md)
- [Product roadmap](docs/roadmap.md)
- [Phase 0 closeout record](docs/phase-0-closeout.md)
- [Phase 1 acceptance review and closeout](docs/phase-1-acceptance-review.md)
- [Phase 2 engineering plan](docs/phase-2-plan.md)

## License

A license has not yet been selected. Public visibility does not by itself grant permission to reuse, modify, or redistribute this repository. Do not assume it is open source until a license is added.
