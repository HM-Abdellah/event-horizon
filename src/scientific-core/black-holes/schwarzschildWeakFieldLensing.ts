import { PHYSICAL_CONSTANTS } from "../constants/physicalConstants";
import { assertPositiveFinite } from "../validation/numeric";

export interface SchwarzschildWeakFieldDeflectionResult {
  /** Input gravitational parameter GM in m^3 s^-2. */
  gravitationalParameterM3PerS2: number;
  /** Asymptotic impact parameter in metres. */
  impactParameterMeters: number;
  /** Schwarzschild radius in metres. */
  schwarzschildRadiusMeters: number;
  /** Impact parameter divided by Schwarzschild radius, dimensionless. */
  impactParameterInSchwarzschildRadii: number;
  /** Leading-order weak-field deflection estimate in radians. */
  deflectionAngleRadians: number;
  /** Same leading-order estimate in arcseconds. */
  deflectionAngleArcseconds: number;
}

/**
 * Calculate the leading-order weak-field deflection of an incoming light ray
 * by an isolated point mass.
 *
 * The impact parameter is the asymptotic transverse offset of the unperturbed
 * incoming ray. This function does not integrate a trajectory or solve a
 * strong-field lensing problem.
 *
 * Equations:
 *   r_s = 2 GM / c²
 *   α ≈ 4 GM / (b c²) = 2 r_s / b
 */
export function calculateSchwarzschildWeakFieldDeflection(
  gravitationalParameterM3PerS2: number,
  impactParameterMeters: number,
): SchwarzschildWeakFieldDeflectionResult {
  assertPositiveFinite(
    gravitationalParameterM3PerS2,
    "Gravitational mass parameter",
  );
  assertPositiveFinite(impactParameterMeters, "Impact parameter");

  const speedOfLight =
    PHYSICAL_CONSTANTS.speedOfLightMetersPerSecond;
  const schwarzschildRadiusMeters =
    (2 * gravitationalParameterM3PerS2) / (speedOfLight * speedOfLight);
  const impactParameterInSchwarzschildRadii =
    impactParameterMeters / schwarzschildRadiusMeters;
  const deflectionAngleRadians =
    (2 * schwarzschildRadiusMeters) / impactParameterMeters;
  const deflectionAngleArcseconds =
    deflectionAngleRadians * (180 / Math.PI) * 3_600;

  const outputs = [
    schwarzschildRadiusMeters,
    impactParameterInSchwarzschildRadii,
    deflectionAngleRadians,
    deflectionAngleArcseconds,
  ];

  if (outputs.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new RangeError(
      "The requested parameters are outside the representable numerical range.",
    );
  }

  return {
    gravitationalParameterM3PerS2,
    impactParameterMeters,
    schwarzschildRadiusMeters,
    impactParameterInSchwarzschildRadii,
    deflectionAngleRadians,
    deflectionAngleArcseconds,
  };
}
