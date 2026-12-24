import { PHYSICAL_CONSTANTS } from "../constants/physicalConstants";
import { assertPositiveFinite } from "../validation/numeric";

/**
 * Convert nominal solar-mass units to the gravitational mass parameter GM.
 *
 * The IAU nominal solar mass parameter is used directly. This avoids
 * converting the nominal unit to kilograms with a rounded solar mass and
 * then multiplying by the measured Newtonian constant G again.
 *
 * @param nominalSolarMasses Mass in nominal solar units (M_sun^N).
 * @returns GM in m^3 s^-2.
 */
export function nominalSolarMassesToGravitationalParameter(
  nominalSolarMasses: number,
): number {
  assertPositiveFinite(nominalSolarMasses, "Nominal solar mass");

  const gravitationalParameter =
    nominalSolarMasses *
    PHYSICAL_CONSTANTS.nominalSolarMassParameterM3PerS2;

  assertPositiveFinite(gravitationalParameter, "Gravitational mass parameter");

  return gravitationalParameter;
}
