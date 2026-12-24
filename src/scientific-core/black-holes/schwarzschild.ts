import {
  PHYSICAL_CONSTANTS,
  REDUCED_PLANCK_CONSTANT_JOULE_SECONDS,
} from "../constants/physicalConstants";
import { assertPositiveFinite } from "../validation/numeric";

export interface SchwarzschildProperties {
  /** Gravitational parameter GM in m^3 s^-2. */
  gravitationalParameterM3PerS2: number;
  /** Schwarzschild event-horizon radius in metres. */
  schwarzschildRadiusMeters: number;
  /** Photon-sphere radius in metres. */
  photonSphereRadiusMeters: number;
  /** Semiclassical Hawking temperature at infinity in kelvin. */
  hawkingTemperatureKelvin: number;
}

/**
 * Calculate properties of an ideal, non-rotating, uncharged Schwarzschild
 * black hole.
 *
 * The input is the gravitational parameter μ = GM, not mass M alone.
 *
 * Equations:
 *   r_s  = 2μ / c²
 *   r_ph = 3μ / c²
 *   T_H  = ħc³ / (8πμk_B)
 *
 * Hawking temperature is a semiclassical theoretical result for an ideal
 * Schwarzschild black hole, not a direct measurement of astrophysical
 * black-hole emission.
 */
export function calculateSchwarzschildProperties(
  gravitationalParameterM3PerS2: number,
): SchwarzschildProperties {
  assertPositiveFinite(
    gravitationalParameterM3PerS2,
    "Gravitational mass parameter",
  );

  const speedOfLight = PHYSICAL_CONSTANTS.speedOfLightMetersPerSecond;
  const boltzmannConstant =
    PHYSICAL_CONSTANTS.boltzmannConstantJoulesPerKelvin;
  const speedOfLightSquared = speedOfLight * speedOfLight;

  const schwarzschildRadiusMeters =
    (2 * gravitationalParameterM3PerS2) / speedOfLightSquared;

  const photonSphereRadiusMeters =
    (3 * gravitationalParameterM3PerS2) / speedOfLightSquared;

  const hawkingTemperatureKelvin =
    (REDUCED_PLANCK_CONSTANT_JOULE_SECONDS *
      speedOfLight *
      speedOfLight *
      speedOfLight) /
    (8 *
      Math.PI *
      gravitationalParameterM3PerS2 *
      boltzmannConstant);

  const results = [
    schwarzschildRadiusMeters,
    photonSphereRadiusMeters,
    hawkingTemperatureKelvin,
  ];

  if (results.some((result) => !Number.isFinite(result) || result <= 0)) {
    throw new RangeError(
      "The requested parameters are outside the representable numerical range.",
    );
  }

  return {
    gravitationalParameterM3PerS2,
    schwarzschildRadiusMeters,
    photonSphereRadiusMeters,
    hawkingTemperatureKelvin,
  };
}
