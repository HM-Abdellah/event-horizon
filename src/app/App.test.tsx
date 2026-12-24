import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the project identity and scientific purpose", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /beyond the event horizon/i }),
    ).toBeTruthy();
    expect(
      screen.getByText(/interactive computational laboratory/i),
    ).toBeTruthy();
  });

  it("clearly distinguishes conceptual artwork from a simulation", () => {
    render(<App />);

    expect(
      screen.getByText(/not a physical simulation/i),
    ).toBeTruthy();
  });
});
