# Scientific Core Principles

**Status:** Implemented initial Schwarzschild model; principles apply to future scientific features.

## Separation of concerns

Scientific calculations belong in framework-independent TypeScript modules. React components collect and validate user-facing inputs, then display outputs. Visualization code renders supplied data and must not independently reimplement physics.

The current model lives under `src/scientific-core/`. It is deliberately independent from React and CSS.

## Units and parameter conventions

- Use SI units internally unless a model explicitly requires another convention.
- Make input and output units explicit.
- Convert user-facing values at well-defined boundaries.
- Include units in labels, exported data, and documentation.
- Test unit conversions independently.
- Never silently mix a nominal conversion constant with a measured physical quantity.

For the first Schwarzschild feature, the user-facing nominal solar-mass input is converted directly to the gravitational parameter \(GM\) through the IAU nominal solar mass parameter. The model functions operate on \(GM\), with radius outputs in metres and temperature in kelvin.

## Numerical representation

JavaScript `number` uses IEEE 754 binary64 floating-point arithmetic. It is the initial default for the current classical model, not a claim that every future model can be safely implemented with ordinary floating-point arithmetic.

Document numerical domains, tolerances, conditioning concerns, and known limitations. Introduce higher precision or specialized numerical methods only when a demonstrated model requirement justifies them.

## Model documentation

Every implemented model should document:
- Physical assumptions and scope.
- Variables, parameters, and units.
- Equations and derivation or authoritative references.
- Valid input domain and edge cases.
- Numerical method, if applicable.
- Expected limitations and interpretation of outputs.

## Validation strategy

Use multiple independent checks where appropriate:
1. Dimensional analysis.
2. Analytically known cases or limiting behavior.
3. Reference values calculated independently, for example with Python.
4. Unit and conversion tests.
5. Boundary and invalid-input tests.
6. Numerical tolerance and regression tests.

Agreement between two implementations is not proof if both reproduce the same mistaken formula or assumption.

## Current model boundary

The current Scientific Core contains only the initial ideal Schwarzschild model: non-rotating, uncharged, and spherically symmetric.

It implements:
- Schwarzschild radius.
- Photon-sphere radius.
- Hawking temperature, identified as a semiclassical theoretical result.

It does not yet implement Kerr geometry, geodesic integration, photon ray tracing, accretion-disk dynamics, or quantum-gravity corrections. Those require separate specifications and validation before implementation.
