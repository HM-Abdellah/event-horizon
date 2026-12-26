import { describe, expect, it } from "vitest";
import {
  CRITICAL_IMPACT_PARAMETER,
  PHOTON_SPHERE_RADIUS,
  SCHWARZSCHILD_RADIUS,
  traceSchwarzschildNullGeodesic,
} from "./schwarzschild-null-geodesics";

describe("Schwarzschild null geodesics", () => {
  it("exposes the analytic photon-sphere and critical-impact scales", () => {
    expect(SCHWARZSCHILD_RADIUS).toBe(1);
    expect(PHOTON_SPHERE_RADIUS).toBe(1.5);
    expect(CRITICAL_IMPACT_PARAMETER).toBeCloseTo(2.59807621135, 10);
  });

  it("captures rays below the critical impact parameter", () => {
    const result = traceSchwarzschildNullGeodesic(2.4);

    expect(result.outcome).toBe("captured");
    expect(result.finalInverseRadius).toBeGreaterThan(1);
    expect(result.steps).toBeGreaterThan(0);
  });

  it("lets rays above the critical impact parameter escape", () => {
    const result = traceSchwarzschildNullGeodesic(2.7);

    expect(result.outcome).toBe("escaped");
    expect(result.finalRadialDerivative).toBeLessThan(0);
    expect(result.angularSweep).toBeGreaterThan(Math.PI);
  });

  it("resolves a strongly bent ray that winds around the black hole", () => {
    const result = traceSchwarzschildNullGeodesic(2.6);

    expect(result.outcome).toBe("escaped");
    expect(result.angularSweep).toBeGreaterThan(3 * Math.PI);
  });

  it("converges toward the same strong-deflection result as the angular step is refined", () => {
    const coarse = traceSchwarzschildNullGeodesic(2.6, { angularStep: 0.04 });
    const fine = traceSchwarzschildNullGeodesic(2.6, { angularStep: 0.02 });

    expect(coarse.outcome).toBe("escaped");
    expect(fine.outcome).toBe("escaped");
    expect(Math.abs(coarse.angularSweep - fine.angularSweep)).toBeLessThan(0.04);
  });

  it("keeps the exactly critical ray near the unstable photon orbit", () => {
    const result = traceSchwarzschildNullGeodesic(CRITICAL_IMPACT_PARAMETER);

    expect(result.outcome).toBe("near-critical");
    expect(result.angularSweep).toBeGreaterThan(10);
    expect(result.finalInverseRadius).toBeCloseTo(1 / PHOTON_SPHERE_RADIUS, 2);
  });

  it("rejects invalid physical and numerical inputs", () => {
    expect(() => traceSchwarzschildNullGeodesic(0)).toThrow(RangeError);
    expect(() => traceSchwarzschildNullGeodesic(Number.NaN)).toThrow(RangeError);
    expect(() => traceSchwarzschildNullGeodesic(3, { observerRadius: 1 })).toThrow(RangeError);
    expect(() => traceSchwarzschildNullGeodesic(3, { angularStep: 0.2 })).toThrow(RangeError);
    expect(() => traceSchwarzschildNullGeodesic(3, { maxSteps: 0 })).toThrow(RangeError);
  });
});
