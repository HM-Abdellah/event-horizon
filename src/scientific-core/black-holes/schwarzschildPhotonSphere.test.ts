import { describe, expect, it } from "vitest";
import {
  calculateSchwarzschildPhotonSphere,
  type PhotonOutcome,
} from "./schwarzschildPhotonSphere";
import { nominalSolarMassesToGravitationalParameter } from "../units/massUnits";

describe("calculateSchwarzschildPhotonSphere", () => {
  it("matches the one-nominal-solar-mass reference case", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);
    const result = calculateSchwarzschildPhotonSphere(
      gravitationalParameter,
      1,
    );

    expect(result.photonSphereRadiusMeters / 1_000).toBeCloseTo(
      4.4298751142,
      8,
    );
    expect(result.criticalImpactParameterMeters / 1_000).toBeCloseTo(
      7.6727687689,
      8,
    );
    expect(result.impactParameterMeters).toBe(
      result.criticalImpactParameterMeters,
    );
    expect(result.outcome).toBe("critical");
  });

  it("classifies capture, critical, and scattering on the exact threshold", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);
    const cases: Array<[number, PhotonOutcome]> = [
      [0.5, "capture"],
      [1, "critical"],
      [1.5, "scattering"],
    ];

    for (const [beta, expectedOutcome] of cases) {
      expect(
        calculateSchwarzschildPhotonSphere(
          gravitationalParameter,
          beta,
        ).outcome,
      ).toBe(expectedOutcome);
    }
  });

  it("scales both physical radii linearly with the gravitational parameter", () => {
    const oneSolarMass =
      nominalSolarMassesToGravitationalParameter(1);
    const one = calculateSchwarzschildPhotonSphere(oneSolarMass, 1.25);
    const two = calculateSchwarzschildPhotonSphere(2 * oneSolarMass, 1.25);

    expect(two.photonSphereRadiusMeters).toBeCloseTo(
      2 * one.photonSphereRadiusMeters,
      12,
    );
    expect(two.criticalImpactParameterMeters).toBeCloseTo(
      2 * one.criticalImpactParameterMeters,
      12,
    );
    expect(two.impactParameterMeters).toBeCloseTo(
      2 * one.impactParameterMeters,
      12,
    );
    expect(two.outcome).toBe(one.outcome);
  });

  it("keeps the dimensionless outcome independent of black-hole mass", () => {
    const oneSolarMass =
      nominalSolarMassesToGravitationalParameter(1);
    const tenSolarMasses =
      nominalSolarMassesToGravitationalParameter(10);

    for (const beta of [0.8, 1, 1.2]) {
      expect(
        calculateSchwarzschildPhotonSphere(oneSolarMass, beta).outcome,
      ).toBe(
        calculateSchwarzschildPhotonSphere(tenSolarMasses, beta).outcome,
      );
    }
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid gravitational parameters: %s",
    (gravitationalParameter) => {
      expect(() =>
        calculateSchwarzschildPhotonSphere(gravitationalParameter, 1),
      ).toThrow(RangeError);
    },
  );

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid dimensionless impact parameters: %s",
    (beta) => {
      const gravitationalParameter =
        nominalSolarMassesToGravitationalParameter(1);

      expect(() =>
        calculateSchwarzschildPhotonSphere(gravitationalParameter, beta),
      ).toThrow(RangeError);
    },
  );

  it("rejects impact parameters outside the representable numerical range", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);

    expect(() =>
      calculateSchwarzschildPhotonSphere(
        gravitationalParameter,
        Number.MAX_VALUE,
      ),
    ).toThrow(RangeError);
  });
});
