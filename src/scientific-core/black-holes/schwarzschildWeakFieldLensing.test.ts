import { describe, expect, it } from "vitest";
import { calculateSchwarzschildWeakFieldDeflection } from "./schwarzschildWeakFieldLensing";
import { nominalSolarMassesToGravitationalParameter } from "../units/massUnits";

describe("calculateSchwarzschildWeakFieldDeflection", () => {
  it("matches the leading-order reference angles at q = 100 and q = 1000", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);
    const schwarzschildRadius =
      (2 * gravitationalParameter) / (299_792_458 ** 2);

    const atOneHundred = calculateSchwarzschildWeakFieldDeflection(
      gravitationalParameter,
      100 * schwarzschildRadius,
    );
    const atOneThousand = calculateSchwarzschildWeakFieldDeflection(
      gravitationalParameter,
      1_000 * schwarzschildRadius,
    );

    expect(atOneHundred.impactParameterInSchwarzschildRadii).toBeCloseTo(
      100,
      10,
    );
    expect(atOneHundred.deflectionAngleRadians).toBeCloseTo(0.02, 12);
    expect(atOneThousand.deflectionAngleRadians).toBeCloseTo(0.002, 12);
  });

  it("is equivalent to 4 GM / (b c²)", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);
    const impactParameterMeters = 100_000_000;
    const result = calculateSchwarzschildWeakFieldDeflection(
      gravitationalParameter,
      impactParameterMeters,
    );
    const expected =
      (4 * gravitationalParameter) /
      (impactParameterMeters * 299_792_458 ** 2);

    expect(result.deflectionAngleRadians).toBeCloseTo(expected, 14);
  });

  it("keeps the angle unchanged when mass and impact parameter scale together", () => {
    const oneSolarMass =
      nominalSolarMassesToGravitationalParameter(1);
    const one = calculateSchwarzschildWeakFieldDeflection(
      oneSolarMass,
      100 * ((2 * oneSolarMass) / 299_792_458 ** 2),
    );
    const twoSolarMasses = 2 * oneSolarMass;
    const two = calculateSchwarzschildWeakFieldDeflection(
      twoSolarMasses,
      100 * ((2 * twoSolarMasses) / 299_792_458 ** 2),
    );

    expect(two.schwarzschildRadiusMeters).toBeCloseTo(
      2 * one.schwarzschildRadiusMeters,
      12,
    );
    expect(two.impactParameterMeters).toBeCloseTo(
      2 * one.impactParameterMeters,
      12,
    );
    expect(two.deflectionAngleRadians).toBeCloseTo(
      one.deflectionAngleRadians,
      12,
    );
  });

  it("halves the leading-order angle when impact parameter doubles", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);
    const impactParameterMeters = 100_000_000;
    const one = calculateSchwarzschildWeakFieldDeflection(
      gravitationalParameter,
      impactParameterMeters,
    );
    const two = calculateSchwarzschildWeakFieldDeflection(
      gravitationalParameter,
      2 * impactParameterMeters,
    );

    expect(two.deflectionAngleRadians).toBeCloseTo(
      one.deflectionAngleRadians / 2,
      14,
    );
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid gravitational parameters: %s",
    (gravitationalParameter) => {
      expect(() =>
        calculateSchwarzschildWeakFieldDeflection(
          gravitationalParameter,
          100_000_000,
        ),
      ).toThrow(RangeError);
    },
  );

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid impact parameters: %s",
    (impactParameter) => {
      const gravitationalParameter =
        nominalSolarMassesToGravitationalParameter(1);

      expect(() =>
        calculateSchwarzschildWeakFieldDeflection(
          gravitationalParameter,
          impactParameter,
        ),
      ).toThrow(RangeError);
    },
  );

  it("rejects outputs outside the representable numerical range", () => {
    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(1);

    expect(() =>
      calculateSchwarzschildWeakFieldDeflection(
        gravitationalParameter,
        Number.MIN_VALUE,
      ),
    ).toThrow(RangeError);
  });
});
