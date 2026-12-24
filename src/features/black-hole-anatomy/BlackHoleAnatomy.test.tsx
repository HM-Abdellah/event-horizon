import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BlackHoleAnatomy from "./BlackHoleAnatomy";

describe("BlackHoleAnatomy", () => {
  it("explains the key Schwarzschild radii and central classical limit", () => {
    render(<BlackHoleAnatomy />);

    expect(
      screen.getByRole("heading", { name: /a black hole is not a solid object/i }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Event horizon" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Photon sphere" })).toBeTruthy();
    expect(screen.getByText("Innermost stable circular orbit")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Classical singularity" })).toBeTruthy();
    expect(screen.getByText(/rₚₕ = 3GM \/ c² = 1.5 rₛ/)).toBeTruthy();
    expect(screen.getByText(/rISCO = 6GM \/ c² = 3 rₛ/)).toBeTruthy();
  });

  it("distinguishes the accretion disk from the black hole itself", () => {
    render(<BlackHoleAnatomy />);

    expect(
      screen.getByText(/the accretion disk is surrounding matter/i),
    ).toBeTruthy();
    expect(
      screen.getByText(/the disk is not part of the black hole itself/i),
    ).toBeTruthy();
  });

  it("labels the radial illustration as a schematic", () => {
    render(<BlackHoleAnatomy />);

    expect(
      screen.getByRole("img", { name: /characteristic radii around a schwarzschild black hole/i }),
    ).toBeTruthy();
    expect(screen.getByText(/coordinate-radius schematic/i)).toBeTruthy();
  });
});
