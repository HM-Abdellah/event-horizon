import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SchwarzschildExplorer from "./SchwarzschildExplorer";

describe("SchwarzschildExplorer", () => {
  it("renders the model outputs for its default mass", () => {
    render(<SchwarzschildExplorer />);

    expect(screen.getByText("Schwarzschild radius")).toBeTruthy();
    expect(screen.getByText("Photon-sphere radius")).toBeTruthy();
    expect(screen.getByText("Hawking temperature")).toBeTruthy();
    expect(screen.getByText("29,532.5")).toBeTruthy();
  });

  it("updates the computed results when the mass changes", () => {
    render(<SchwarzschildExplorer />);

    const massInput = screen.getByRole("spinbutton", {
      name: /mass in nominal solar units/i,
    });

    fireEvent.change(massInput, { target: { value: "20" } });

    expect(screen.getByText("59,065.0")).toBeTruthy();
  });

  it("shows validation feedback instead of calculating invalid mass", () => {
    render(<SchwarzschildExplorer />);

    const massInput = screen.getByRole("spinbutton", {
      name: /mass in nominal solar units/i,
    });

    fireEvent.change(massInput, { target: { value: "-5" } });

    expect(
      screen.getByText(/enter a finite mass between 0.1 and 1,000,000,000/i),
    ).toBeTruthy();
    expect(screen.getAllByText("—").length).toBeGreaterThan(0);
  });
});
