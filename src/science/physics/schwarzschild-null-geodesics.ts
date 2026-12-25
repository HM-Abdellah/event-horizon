export const SCHWARZSCHILD_RADIUS = 1;
export const PHOTON_SPHERE_RADIUS = 1.5;
export const CRITICAL_IMPACT_PARAMETER = (3 * Math.sqrt(3)) / 2;

export type NullGeodesicOutcome = "captured" | "escaped" | "near-critical";

export interface NullGeodesicOptions {
  observerRadius?: number;
  angularStep?: number;
  maxSteps?: number;
}

export interface NullGeodesicResult {
  outcome: NullGeodesicOutcome;
  angularSweep: number;
  finalInverseRadius: number;
  finalRadialDerivative: number;
  steps: number;
}

type State = {
  inverseRadius: number;
  radialDerivative: number;
};

function derivative(state: State): State {
  const { inverseRadius: u, radialDerivative: du } = state;
  return {
    inverseRadius: du,
    radialDerivative: 1.5 * SCHWARZSCHILD_RADIUS * u * u - u,
  };
}

function addScaled(state: State, delta: State, scale: number): State {
  return {
    inverseRadius: state.inverseRadius + delta.inverseRadius * scale,
    radialDerivative: state.radialDerivative + delta.radialDerivative * scale,
  };
}

function rk4(state: State, step: number): State {
  const k1 = derivative(state);
  const k2 = derivative(addScaled(state, k1, step * 0.5));
  const k3 = derivative(addScaled(state, k2, step * 0.5));
  const k4 = derivative(addScaled(state, k3, step));

  return {
    inverseRadius:
      state.inverseRadius +
      (step / 6) * (k1.inverseRadius + 2 * k2.inverseRadius + 2 * k3.inverseRadius + k4.inverseRadius),
    radialDerivative:
      state.radialDerivative +
      (step / 6) *
        (k1.radialDerivative +
          2 * k2.radialDerivative +
          2 * k3.radialDerivative +
          k4.radialDerivative),
  };
}

/**
 * Trace an inward Schwarzschild null geodesic using u = 1/r and azimuth φ.
 *
 * The dimensionless orbit equation is:
 *   d²u/dφ² + u = 3 r_s u² / 2
 *
 * Impact parameter b is measured at infinity. The observer is initialized at a
 * finite radius using the Schwarzschild radial potential. This reference solver
 * is intentionally independent of the GLSL renderer and is used by unit tests.
 */
export function traceSchwarzschildNullGeodesic(
  impactParameter: number,
  options: NullGeodesicOptions = {},
): NullGeodesicResult {
  const observerRadius = options.observerRadius ?? 18;
  const angularStep = options.angularStep ?? 0.025;
  const nearPhotonSphereStep = angularStep * 0.5;
  const maxSteps = options.maxSteps ?? 1024;

  if (!Number.isFinite(impactParameter) || impactParameter <= 0) {
    throw new RangeError("Impact parameter must be a positive finite number.");
  }
  if (!Number.isFinite(observerRadius) || observerRadius <= SCHWARZSCHILD_RADIUS) {
    throw new RangeError("Observer radius must be outside the Schwarzschild radius.");
  }
  if (!Number.isFinite(angularStep) || angularStep <= 0 || angularStep > 0.1) {
    throw new RangeError("Angular step must be greater than zero and no larger than 0.1 radians.");
  }
  if (!Number.isInteger(maxSteps) || maxSteps < 1 || maxSteps > 100_000) {
    throw new RangeError("Maximum steps must be an integer between 1 and 100000.");
  }

  const inverseRadius = 1 / observerRadius;
  const radialPotential =
    1 / (impactParameter * impactParameter) -
    inverseRadius * inverseRadius +
    SCHWARZSCHILD_RADIUS * inverseRadius * inverseRadius * inverseRadius;

  if (radialPotential < 0) {
    throw new RangeError("The impact parameter is not available at this observer radius.");
  }

  let state: State = {
    inverseRadius,
    radialDerivative: Math.sqrt(radialPotential),
  };
  let angularSweep = 0;

  for (let stepIndex = 0; stepIndex < maxSteps; stepIndex += 1) {
    const step = state.inverseRadius > 0.35 ? nearPhotonSphereStep : angularStep;
    state = rk4(state, step);
    angularSweep += step;

    if (state.inverseRadius >= 0.9995 / SCHWARZSCHILD_RADIUS) {
      return {
        outcome: "captured",
        angularSweep,
        finalInverseRadius: state.inverseRadius,
        finalRadialDerivative: state.radialDerivative,
        steps: stepIndex + 1,
      };
    }

    if (
      state.inverseRadius <= 0.00085 / SCHWARZSCHILD_RADIUS &&
      state.radialDerivative < 0 &&
      angularSweep > 0.1
    ) {
      return {
        outcome: "escaped",
        angularSweep,
        finalInverseRadius: state.inverseRadius,
        finalRadialDerivative: state.radialDerivative,
        steps: stepIndex + 1,
      };
    }

    if (state.inverseRadius < 0) {
      return {
        outcome: "escaped",
        angularSweep,
        finalInverseRadius: state.inverseRadius,
        finalRadialDerivative: state.radialDerivative,
        steps: stepIndex + 1,
      };
    }
  }

  return {
    outcome: "near-critical",
    angularSweep,
    finalInverseRadius: state.inverseRadius,
    finalRadialDerivative: state.radialDerivative,
    steps: maxSteps,
  };
}
