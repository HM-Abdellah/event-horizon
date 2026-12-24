# Scientific Core Principles

**Status:** Initial engineering principles. Exact constants, formulas, domains, and tolerances must be specified and verified per model before implementation.

## Separation of concerns

Scientific calculations belong in framework-independent TypeScript modules. React components collect inputs and present outputs; visualization code renders supplied data and must not independently reimplement physics.

## Units

- Use SI units internally unless a model explicitly requires another convention.
- Make input and output units explicit.
- Convert user-facing values at well-defined boundaries.
- Include units in labels, exported data, and documentation.
- Test conversion functions independently.

## Numerical representation

JavaScript `number` uses IEEE 754 binary64 floating-point arithmetic. It is the initial default for classical calculations, not a claim that every future model can be safely implemented with ordinary floating-point arithmetic.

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

Do not treat agreement between two implementations as proof if both reproduce the same mistaken formula or assumption.

## Initial Schwarzschild model scope

The first planned experiment concerns an idealized Schwarzschild black hole: non-rotating and uncharged, described by the relevant classical spacetime model.

Candidate outputs include:
- Schwarzschild radius.
- Photon-sphere radius.
- Hawking temperature, clearly identified as a semiclassical theoretical result.

Each formula, constant, unit, assumption, and test reference must be reviewed before implementation. Do not imply that this initial model describes rotating or charged black holes.
