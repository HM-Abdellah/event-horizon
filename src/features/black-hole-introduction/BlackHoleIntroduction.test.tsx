import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BlackHoleIntroduction from "./BlackHoleIntroduction";

describe("BlackHoleIntroduction", () => {
  it("defines a black hole through its event horizon", () => {
    render(<BlackHoleIntroduction />);

    expect(
      screen.getByRole("heading", {
        name: "A black hole is a region of spacetime.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(/the defining feature is this causal boundary/i),
    ).toBeTruthy();
    expect(
      screen.getByText(/not a hard shell or a surface made of matter/i),
    ).toBeTruthy();
  });

  it("explains independent ways astronomers study black holes", () => {
    render(<BlackHoleIntroduction />);

    for (const heading of [
      "Stellar orbits",
      "Hot surrounding matter",
      "Gravitational lensing",
      "Gravitational waves",
    ]) {
      expect(
        screen.getByRole("heading", { name: heading }),
      ).toBeTruthy();
    }

    expect(
      screen.getByText(/not photographs of the interior/i),
    ).toBeTruthy();
  });

  it("distinguishes stellar collapse from unresolved supermassive origins", () => {
    render(<BlackHoleIntroduction />);

    expect(
      screen.getByRole("heading", { name: "Stellar-mass black holes" }),
    ).toBeTruthy();
    expect(
      screen.getByText(/still investigating how their first seeds formed/i),
    ).toBeTruthy();
  });

  it("provides a clear next step into Black Hole Anatomy", () => {
    render(<BlackHoleIntroduction />);

    expect(
      screen.getByRole("link", { name: /explore black hole anatomy/i })
        .getAttribute("href"),
    ).toBe("#anatomy");
  });
});
