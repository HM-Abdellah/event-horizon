import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PhotonSphereExperiment from "./PhotonSphereExperiment";

describe("PhotonSphereExperiment", () => {
  it("renders the critical state and computed reference outputs", () => {
    render(<PhotonSphereExperiment />);

    expect(
      screen.getByRole("heading", { name: "Photon Sphere Experiment" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("status", { name: "Photon outcome" }).textContent,
    ).toContain("Critical trajectory");
    expect(
      screen.getByRole("status", {
        name: "Photon-sphere radius in kilometres",
      }).textContent,
    ).toContain("44.2988");
    expect(
      screen.getByRole("status", {
        name: "Critical impact parameter in kilometres",
      }).textContent,
    ).toContain("76.7277");
  });

  it("updates the outcome when the dimensionless impact parameter crosses the threshold", () => {
    render(<PhotonSphereExperiment />);

    const betaInput = screen.getByRole("spinbutton", {
      name: "Dimensionless impact parameter β",
    });

    fireEvent.change(betaInput, { target: { value: "0.5" } });
    expect(
      screen.getByRole("status", { name: "Photon outcome" }).textContent,
    ).toContain("Photon captured");

    fireEvent.change(betaInput, { target: { value: "1.5" } });
    expect(
      screen.getByRole("status", { name: "Photon outcome" }).textContent,
    ).toContain("Photon scattered");
  });

  it("shows validation feedback and clears outputs for invalid beta", () => {
    render(<PhotonSphereExperiment />);

    const betaInput = screen.getByRole("spinbutton", {
      name: "Dimensionless impact parameter β",
    });

    fireEvent.change(betaInput, { target: { value: "0" } });

    expect(
      screen.getByText(/enter a finite β value from 0.1 to 3/i),
    ).toBeTruthy();
    expect(
      screen.getByRole("status", { name: "Photon outcome" }).textContent,
    ).toContain("Awaiting valid inputs");
    expect(
      screen.getByRole("status", {
        name: "Critical impact parameter in kilometres",
      }).textContent,
    ).toContain("—");
  });

  it("updates the physical scale when the black-hole mass changes", () => {
    render(<PhotonSphereExperiment />);

    const massInput = screen.getByRole("spinbutton", {
      name: "Mass in nominal solar units",
    });
    const criticalOutput = screen.getByRole("status", {
      name: "Critical impact parameter in kilometres",
    });

    const initialText = criticalOutput.textContent;
    fireEvent.change(massInput, { target: { value: "20" } });

    expect(criticalOutput.textContent).not.toBe(initialText);
  });
});
