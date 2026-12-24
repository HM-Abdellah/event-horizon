/**
 * Constants used by the first Schwarzschild model.
 * Sources and conventions are documented in docs/scientific/schwarzschild-model.md.
 */
export const PHYSICAL_CONSTANTS = {
  /** Speed of light in vacuum, exact SI defining constant (m s^-1). */
  speedOfLightMetersPerSecond: 299_792_458,

  /**
   * Newtonian gravitational constant from CODATA 2022 (m^3 kg^-1 s^-2).
   * Measured value with relative standard uncertainty 2.2e-5.
   */
  newtonianGravitationalConstantM3PerKgS2: 6.6743e-11,

  /** Planck constant, exact SI defining constant (J s). */
  planckConstantJouleSeconds: 6.626_070_15e-34,

  /** Boltzmann constant, exact SI defining constant (J K^-1). */
  boltzmannConstantJoulesPerKelvin: 1.380_649e-23,

  /**
   * IAU 2015 nominal solar mass parameter, (GM)_sun^N (m^3 s^-2).
   * Exact as a nominal conversion factor, not a measurement of the Sun.
   */
  nominalSolarMassParameterM3PerS2: 1.327_124_4e20,
} as const;

/** Reduced Planck constant ħ = h / (2π), in J s. */
export const REDUCED_PLANCK_CONSTANT_JOULE_SECONDS =
  PHYSICAL_CONSTANTS.planckConstantJouleSeconds / (2 * Math.PI);
