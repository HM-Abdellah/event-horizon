# Application Architecture

**Architecture:** Static-first, feature-oriented Hybrid Architecture  
**Status:** Implemented foundation; further capabilities are added only when required by a feature.

## Product delivery constraint

The public application must be accessible from a normal browser URL without requiring visitors to clone the repository, install software, create an account, configure secrets, or run a server.

The deployment target is GitHub Pages. The application is therefore a static, client-side web application.

Live URL: https://hm-abdellah.github.io/event-horizon/

## Technology and responsibility boundaries

| Area | Current choice | Responsibility |
|---|---|---|
| UI | React | Composition and interaction |
| Language | TypeScript | Application and scientific code |
| Build | Vite | Development server and static production build |
| Scientific Core | Framework-independent TypeScript | Physical calculations and input-domain validation |
| Styling | CSS, shared custom properties | Visual system and responsive compositions |
| Unit/component tests | Vitest + Testing Library | Scientific and UI behavior |
| Browser tests | Playwright | Responsive layouts and real browser interaction |
| Static analysis | ESLint | Code-quality checks |
| Hosting | GitHub Pages | Public static website |
| CI/CD | GitHub Actions | Audit, test, build, and deployment |

Python is reserved for offline independent scientific verification. A runtime Python server is not part of the initial product architecture.

## Hybrid frontend organization

The code is organized around product features, with shared foundations:

- `src/app/`: application composition and page-level shell.
- `src/features/`: feature-owned controls, presentation, and interactions.
- `src/scientific-core/`: physical constants, unit conventions, validation, and model calculations.
- `src/styles/`: design tokens and global styles.
- `docs/`: architecture, design, roadmap, and scientific specifications.

Shared and infrastructure modules must not depend on feature implementations. Scientific calculations must not live inside React components or presentation code. Avoid circular dependencies and abstractions without a demonstrated need.

## Current runtime flow

```text
Visitor input
    ↓
React feature UI
    ↓
Input-domain validation
    ↓
Framework-independent Scientific Core
    ↓
Typed model outputs in SI units
    ↓
Formatted result presentation and explanatory diagram
```

The current Schwarzschild feature calculates synchronously in the browser because the model is computationally small. Web Workers, a server, and state-management frameworks are not justified by the current requirements.

## Scientific visualization boundary

The primary black-hole exploration scene uses a self-contained Canvas 2D renderer to project deterministic 3D scene coordinates into a responsive perspective view. It supports camera orbit, zoom, reference-radius markers, and region selection without a runtime visualization dependency. The accretion-disk particles and lighting are illustrative art direction; this renderer is not a hydrodynamic model, spacetime embedding, null-geodesic solver, or relativistic ray tracer. The separate anatomy SVG remains a coordinate-radius schematic.

Future visualization libraries such as Three.js or WebGPU remain optional implementation choices. Adopt them only if a measured feature requirement justifies the dependency and its performance cost. Visualization components consume computed scientific data; they do not reimplement physics.

## Static-hosting constraints

- No mandatory runtime backend or database.
- No private API keys or secrets in browser code.
- No essential feature may depend on a paid service.
- Vite uses the repository base path `/event-horizon/` for production.
- Current navigation uses page anchors; no client-side router is needed yet.
- If multiple routes are introduced later, routing and refresh behavior must be verified against GitHub Pages before adoption.
- Direct page load, refresh, asset paths, and the published build are part of deployment verification.

## Responsive and accessibility requirements

Desktop, tablet, and mobile are first-class targets. The interface adapts layout and navigation to available space rather than merely shrinking a desktop canvas.

The browser test suite checks representative viewport widths from 320px to 1440px for:
- Visible primary navigation and page content.
- Unexpected horizontal overflow.
- The core mass-control interaction and resulting scientific output.
- Invalid input feedback.

Every later feature must add appropriate layout, touch interaction, focus visibility, chart/canvas resizing, reduced-motion, and accessibility checks.

Reducing rendering quality on constrained devices must not silently change scientific calculations.

## Dependency and complexity policy

Keep dependencies purposeful and audited. Use the smallest architecture that preserves scientific correctness, accessibility, testability, and maintainability. Add a runtime service, data store, worker, visualization framework, or abstraction only when a specific feature demonstrates the need.
