# EVENT HORIZON

**An Interactive Computational Laboratory for Black Hole Physics.**

EVENT HORIZON is a public, browser-based project for exploring black-hole physics through interactive parameters, transparent equations, scientific calculations, and carefully labeled visualizations.

## Live experience

**[Open EVENT HORIZON](https://hm-abdellah.github.io/event-horizon/)**

The website is deployed on GitHub Pages. Visitors can open it directly in a modern browser on desktop, tablet, or mobile. No clone, installation, account, API key, or local server is required.

## Current status

The project has completed its Phase 0 foundation gate. Phase 1 — The Black Hole Experience — is in progress, with a connected educational path from the introductory physics to the first interactive model.

- **Black Hole Introduction** defines a black hole through its event horizon, explains how astronomers study black holes, and distinguishes established stellar-collapse pathways from open questions about supermassive black-hole seeds.
- **Black Hole Anatomy** explains the event horizon, photon sphere, innermost stable circular orbit (ISCO), classical singularity, and the distinction between a black hole and its surrounding accretion disk.
- The anatomy diagram shows the correct Schwarzschild radius ratios and is explicitly labeled as a coordinate schematic, not a perspective rendering or simulation.
- **Schwarzschild Explorer** lets visitors change an idealized black hole's mass and inspect the event-horizon radius, photon-sphere radius, and semiclassical Hawking temperature.

The calculations run in the browser through a framework-independent TypeScript Scientific Core. Every diagram states whether it is schematic or computed; no decorative artwork is presented as a physical simulation.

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

The current Schwarzschild model represents an ideal, spherically symmetric, non-rotating, uncharged black hole. Hawking temperature is identified as a semiclassical theoretical result, not a direct observation of an astrophysical black hole.

See the [Black-Hole Introduction notes](docs/scientific/black-hole-introduction.md) and [Schwarzschild model specification](docs/scientific/schwarzschild-model.md).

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

## License

A license has not yet been selected. Public visibility does not by itself grant permission to reuse, modify, or redistribute this repository. Do not assume it is open source until a license is added.
