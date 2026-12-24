import { describe, expect, it } from "vitest";
import { calculateSchwarzschildProperties } from "./schwarzschild";
import { nominalSolarMassesToGravitationalParameter } from "../units/massUnits";
import { PHYSICAL_CONSTANTS } from "../constants/physicalConstants";

describe("nominalSolarMassesToGravitationalParameter", () => {
  it("uses the IAU nominal solar mass parameter", () => {
    expect(nominalSolarMassesToGravitationalParameter(1)).toBe(
      PHYSICAL_CONSTANTS.nominalSolarMassParameterM3PerS2,
    );
    expect(nominalSolarMassesToGravitationalParameter(10)).toBe(
      10 * PHYSICAL_CONSTANTS.nominalSolarMassParameterM3PerS2,
    );
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid mass input: %s",
    (mass) => {
      expect(() => nominalSolarMassesToGravitationalParameter(mass)).toThrow(
        RangeError,
      );
    },
  );
});

describe("calculateSchwarzschildProperties", () => {
  it("matches the one-nominal-solar-mass reference case", () => {
    const parameter =
      PHYSICAL_CONSTANTS.nominalSolarMassParameterM3PerS2;
    const result = calculateSchwarzschildProperties(parameter);

    expect(result.schwarzschildRadiusMeters / 1_000).toBeCloseTo(
      2.9532500761,
      8,
    );
    expect(result.photonSphereRadiusMeters / 1_000).toBeCloseTo(
      4.4298751142,
      8,
    );
    expect(result.hawkingTemperatureKelvin).toBeCloseTo(
      6.170260411e-8,
      17,
    );
  });

  it("places the photon sphere at exactly 1.5 Schwarzschild radii", () => {
    const result = calculateSchwarzschildProperties(4.2e20);

    expect(
      result.photonSphereRadiusMeters / result.schwarzschildRadiusMeters,
    ).toBeCloseTo(1.5, 14);
  });

  it("makes Hawking temperature inversely proportional to GM", () => {
    const one = calculateSchwarzschildProperties(1.3271244e20);
    const ten = calculateSchwarzschildProperties(10 * 1.3271244e20);

    expect(ten.hawkingTemperatureKelvin).toBeCloseTo(
      one.hawkingTemperatureKelvin / 10,
      20,
    );
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid gravitational parameters: %s",
    (parameter) => {
      expect(() => calculateSchwarzschildProperties(parameter)).toThrow(
        RangeError,
      );
    },
  );
});
