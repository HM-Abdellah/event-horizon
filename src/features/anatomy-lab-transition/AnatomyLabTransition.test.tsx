import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AnatomyLabTransition from "./AnatomyLabTransition";

describe("AnatomyLabTransition", () => {
  it("connects the anatomy concepts to their corresponding laboratory models", () => {
    render(<AnatomyLabTransition />);

    expect(screen.getByRole("heading", { name: /you know the structure/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /open schwarzschild explorer/i }).getAttribute("href"))
      .toBe("#schwarzschild-explorer");
    expect(screen.getByRole("link", { name: /open photon sphere experiment/i }).getAttribute("href"))
      .toBe("#photon-sphere-experiment");
    expect(screen.getByRole("link", { name: /open lensing experiment/i }).getAttribute("href"))
      .toBe("#weak-field-lensing-experiment");
    expect(screen.getByRole("link", { name: /enter 3d simulation/i }).getAttribute("href"))
      .toBe("#black-hole-simulation");
  });

  it("states the weak-field approximation boundary", () => {
    render(<AnatomyLabTransition />);
    expect(screen.getByText(/weak-field lensing experiment is an approximation/i)).toBeTruthy();
    expect(screen.getByText(/should not be used as a strong-field description/i)).toBeTruthy();
  });
});
