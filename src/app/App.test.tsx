import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

describe("App", () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
  it("renders the project identity and scientific purpose", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /beyond the event horizon/i }),
    ).toBeTruthy();
    expect(
      screen.getByText(/interactive computational laboratory/i),
    ).toBeTruthy();
  });

  it("links the main navigation to the learning path and anatomy", () => {
    render(<App />);

    expect(
      screen.getByRole("link", { name: "Learn" }).getAttribute("href"),
    ).toBe("#introduction");
    expect(
      screen.getByRole("link", { name: "Anatomy" }).getAttribute("href"),
    ).toBe("#anatomy");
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

  it("clearly distinguishes the interactive visual model from physical simulations", () => {
    render(<App />);

    expect(
      screen.getByText(/GPU pass numerically integrates the Schwarzschild null-geodesic orbit equation/i),
    ).toBeTruthy();
  });
});
