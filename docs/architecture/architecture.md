# Initial Application Architecture

**Status:** Accepted direction; implementation details remain subject to repository-level verification.

## Product delivery constraint

The public application must be accessible worldwide through a normal browser URL, without requiring visitors to clone the repository, install software, create an account, configure secrets, or run a local server.

The initial deployment target is GitHub Pages. Therefore, the public application is a static, client-side web application.

## Architecture

- **Application:** React + TypeScript, built with Vite.
- **Product organization:** Hybrid architecture: feature-oriented modules supported by shared UI and technical infrastructure.
- **Scientific computation:** TypeScript modules running in the browser.
- **Visualization:** Plotly for 2D plots; Three.js / React Three Fiber for selected 3D scenes.
- **Verification:** Python may be used offline to independently check scientific calculations.
- **Hosting:** GitHub Pages, deployed through GitHub Actions.
- **Persistence:** No server-side database in the initial release. Browser-local persistence may be introduced only where useful.

## Dependency boundaries

1. Application composition owns routing, providers, and global layouts.
2. Feature modules own feature-specific UI, interaction, and presentation logic.
3. Shared modules contain genuinely reusable UI primitives and utilities.
4. Infrastructure contains technical adapters such as API clients or rendering helpers when they are actually needed.
5. Scientific calculations must not live inside React components or visualization code.
6. Shared and infrastructure modules must not depend on feature implementations.
7. Avoid circular dependencies and premature abstractions.

## Static-hosting constraints

- No mandatory runtime backend.
- No secrets or private API keys in browser code.
- No essential feature may depend on a paid external service.
- Configure Vite's base path for the repository deployment URL.
- Use routing compatible with static hosting; a hash-based router is the initial safe option unless deployment configuration proves another strategy reliable.
- Verify direct navigation, refresh behavior, asset paths, and the deployed build.

## Responsive requirement

Desktop, tablet, and mobile are first-class targets. Layouts must adapt to available space and input method rather than merely shrinking the desktop interface.

Every feature must be checked for overflow, readable typography, touch interaction, chart usability, canvas resizing, and reduced-motion preferences.

Reducing rendering quality on constrained devices must not silently change the underlying scientific calculation.

## Complexity policy

Do not add a backend, database, state-management framework, worker system, or abstraction layer without a demonstrated requirement. Prefer the smallest architecture that preserves scientific correctness, testability, accessibility, and maintainability.
