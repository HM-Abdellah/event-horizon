import { PHYSICAL_CONSTANTS } from "../constants/physicalConstants";
import { assertPositiveFinite } from "../validation/numeric";

export type PhotonOutcome = "capture" | "critical" | "scattering";

export interface SchwarzschildPhotonSphereResult {
  /** Input gravitational parameter GM in m^3 s^-2. */
  gravitationalParameterM3PerS2: number;
  /** Dimensionless asymptotic impact parameter β = b / b_crit. */
  dimensionlessImpactParameter: number;
  /** Schwarzschild photon-sphere areal radius in metres. */
  photonSphereRadiusMeters: number;
  /** Critical impact parameter at infinity in metres. */
  criticalImpactParameterMeters: number;
  /** Physical impact parameter b = β × b_crit in metres. */
  impactParameterMeters: number;
  /** Outcome for an incoming photon from the asymptotically flat region. */
  outcome: PhotonOutcome;
}

/**
 * Calculate the photon-sphere scale and classify an incoming null geodesic
 * in an ideal Schwarzschild spacetime.
 *
 * The impact parameter is defined at infinity, not as a closest-approach
 * coordinate radius. The dimensionless β input is used directly for the
 * exact critical-boundary comparison.
 *
 * Equations:
 *   r_ph = 3 GM / c²
 *   b_crit = √3 r_ph = 3√3 GM / c²
 *   b = β b_crit
 *
 * This is an analytical capture/scattering classifier, not a trajectory
 * integrator or ray-tracing implementation.
 */
export function calculateSchwarzschildPhotonSphere(
  gravitationalParameterM3PerS2: number,
  dimensionlessImpactParameter: number,
): SchwarzschildPhotonSphereResult {
  assertPositiveFinite(
    gravitationalParameterM3PerS2,
    "Gravitational mass parameter",
  );
  assertPositiveFinite(
    dimensionlessImpactParameter,
    "Dimensionless impact parameter",
  );

  const speedOfLight =
    PHYSICAL_CONSTANTS.speedOfLightMetersPerSecond;
  const speedOfLightSquared = speedOfLight * speedOfLight;

  const photonSphereRadiusMeters =
    (3 * gravitationalParameterM3PerS2) / speedOfLightSquared;
  const criticalImpactParameterMeters =
    Math.sqrt(3) * photonSphereRadiusMeters;
  const impactParameterMeters =
    dimensionlessImpactParameter * criticalImpactParameterMeters;

  assertPositiveFinite(photonSphereRadiusMeters, "Photon-sphere radius");
  assertPositiveFinite(
    criticalImpactParameterMeters,
    "Critical impact parameter",
  );
  assertPositiveFinite(impactParameterMeters, "Impact parameter");

  const outcome: PhotonOutcome =
    dimensionlessImpactParameter < 1
      ? "capture"
      : dimensionlessImpactParameter > 1
        ? "scattering"
        : "critical";

  return {
    gravitationalParameterM3PerS2,
    dimensionlessImpactParameter,
    photonSphereRadiusMeters,
    criticalImpactParameterMeters,
    impactParameterMeters,
    outcome,
  };
}
