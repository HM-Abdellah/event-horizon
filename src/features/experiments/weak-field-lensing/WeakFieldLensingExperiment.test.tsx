import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import WeakFieldLensingExperiment from "./WeakFieldLensingExperiment";

describe("WeakFieldLensingExperiment", () => {
  it("renders the leading-order reference result and computed graph", () => {
    render(<WeakFieldLensingExperiment />);

    expect(
      screen.getByRole("heading", { name: "Weak-Field Gravitational Lensing" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("status", { name: "Approximation validity guidance" }).textContent,
    ).toContain("Within conservative reference range");
    expect(
      screen.getByRole("status", { name: "Deflection angle in radians" }).textContent,
    ).toContain("0.02");
    expect(
      screen.getByRole("img", {
        name: /weak-field deflection estimate versus impact parameter/i,
      }),
    ).toBeTruthy();
    expect(screen.getByRole("table")).toBeTruthy();
  });

  it("updates the deflection estimate and shows a caution outside the reference range", () => {
    render(<WeakFieldLensingExperiment />);

    fireEvent.change(
      screen.getByRole("spinbutton", {
        name: "Impact parameter in Schwarzschild radii",
      }),
      { target: { value: "50" } },
    );

    expect(
      screen.getByRole("status", { name: "Deflection angle in radians" }).textContent,
    ).toContain("0.04");
    expect(
      screen.getByRole("status", { name: "Approximation validity guidance" }).textContent,
    ).toContain("Outside conservative reference range");
  });

  it("keeps the leading-order angle unchanged when mass changes at fixed b/rs", () => {
    render(<WeakFieldLensingExperiment />);

    const angle = screen.getByRole("status", {
      name: "Deflection angle in radians",
    }).textContent;

    fireEvent.change(
      screen.getByRole("spinbutton", { name: "Mass in nominal solar units" }),
      { target: { value: "20" } },
    );

    expect(
      screen.getByRole("status", { name: "Deflection angle in radians" }).textContent,
    ).toBe(angle);
  });

  it("clears computed outputs for invalid input", () => {
    render(<WeakFieldLensingExperiment />);

    fireEvent.change(
      screen.getByRole("spinbutton", { name: "Impact parameter in Schwarzschild radii" }),
      { target: { value: "0" } },
    );

    expect(
      screen.getByRole("status", { name: "Deflection angle in radians" }).textContent,
    ).toContain("—");
    expect(
      screen.getByRole("status", { name: "Approximation validity guidance" }).textContent,
    ).toContain("Awaiting valid inputs");
  });
});
