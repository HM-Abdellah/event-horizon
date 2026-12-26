import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

describe("App", () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses an astronomical observation for the decorative opening", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /a window into extreme gravity/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("img", { name: /event horizon telescope observation of m87/i }),
    ).toBeTruthy();
    const hero = screen.getByRole("region", { name: /a window into extreme gravity/i });
    expect(
      within(hero).getByRole("link", { name: /enter the laboratory/i }).getAttribute("href"),
    ).toBe("#laboratory");
    expect(document.querySelector("#overview .scene-viewport")).toBeNull();
  });

  it("provides a three-stage observatory journey from observation to experiment", () => {
    render(<App />);

    const journey = screen.getByRole("region", { name: /your journey through the observatory/i });
    expect(journey.querySelectorAll(".observatory-step")).toHaveLength(3);
    expect(screen.getByRole("link", { name: /begin with evidence/i }).getAttribute("href")).toBe("#introduction");
    expect(screen.getByRole("link", { name: /read the structure/i }).getAttribute("href")).toBe("#anatomy");
    expect(screen.getByRole("link", { name: /test the models/i }).getAttribute("href")).toBe("#laboratory");
  });

  it("keeps the interactive simulation and experiments inside the laboratory", () => {
    render(<App />);

    expect(document.querySelector("#laboratory #black-hole-simulation .scene-viewport")).toBeTruthy();
    expect(document.querySelector("#laboratory #schwarzschild-explorer")).toBeTruthy();
    expect(document.querySelector("#laboratory #photon-sphere-experiment")).toBeTruthy();
    expect(document.querySelector("#laboratory #weak-field-lensing-experiment")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /from observation to experiment/i }),
    ).toBeTruthy();
  });

  it("links the main navigation to the learning path and anatomy", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "Learn" }).getAttribute("href")).toBe("#introduction");
    expect(screen.getByRole("link", { name: "Anatomy" }).getAttribute("href")).toBe("#anatomy");
    expect(screen.getByRole("link", { name: "Laboratory" }).getAttribute("href")).toBe("#laboratory");
    expect(
      screen.getByRole("heading", {
        name: /a black hole is a region of spacetime/i,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: /a black hole is not a solid object/i,
      }),
    ).toBeTruthy();
  });

  it("clearly distinguishes the ray-tracing visualization from a complete physical simulation", () => {
    render(<App />);

    expect(
      screen.getByText(/gpu pass numerically integrates the schwarzschild null-geodesic orbit equation/i),
    ).toBeTruthy();
    expect(screen.getByText(/not a grmhd plasma simulation/i)).toBeTruthy();
  });
});
