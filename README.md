# EVENT HORIZON

**An Interactive Computational Laboratory for Black Hole Physics.**

EVENT HORIZON is an open-source, browser-based scientific exploration platform focused on black-hole physics. It aims to make physical models explorable through interactive parameters, transparent equations, numerical calculations, and scientific visualizations.

## Project goals

- Explore black-hole physics through interactive experiments.
- Present equations, assumptions, units, and model limitations alongside results.
- Keep scientific calculations testable and independent from presentation.
- Provide a responsive experience on desktop, tablet, and mobile.
- Make the public experience available directly in a browser, without installation or an account.

## Access

The source code is hosted in this repository. The public website is intended to be deployed with **GitHub Pages**. A live URL will be added after deployment has been configured and verified.

## Technology direction

- React + TypeScript + Vite
- Client-side scientific calculations
- Plotly for 2D scientific plots
- Three.js / React Three Fiber for selected 3D experiences
- Vitest and Playwright for testing
- GitHub Actions and GitHub Pages for build and deployment

Python may be used offline for independent scientific verification. The public website will not require a Python server, paid hosting, API keys, or a database.

## Scientific integrity

Visualizations must be based on documented models and computed or clearly identified illustrative data. Equations, units, assumptions, numerical limitations, and references should be discoverable by users. A visually convincing scene must never be presented as a physical simulation unless it is actually supported by the implemented model.

## Initial milestone

The first planned vertical slice is the **Schwarzschild Explorer**: an interactive exploration of a non-rotating, uncharged black-hole model, beginning with validated calculations such as the Schwarzschild radius, photon-sphere radius, and Hawking temperature.

## Project status

Early foundation stage. Architecture and scientific specifications are being established before the first application implementation.

## License

A license has not yet been selected. Until one is added, do not assume that this repository grants permission to reuse, modify, or redistribute its contents.
