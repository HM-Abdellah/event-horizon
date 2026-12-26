import { fireEvent, render, screen } from "@testing-library/react";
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

  it("lets visitors inspect the measurement, inference, and limits of each evidence channel", () => {
    render(<BlackHoleIntroduction />);

    const panel = screen.getByRole("region", { name: "Selected evidence analysis" });
    const stellarOrbits = screen.getByRole("button", { name: "Inspect Stellar orbits evidence" });
    const surroundingMatter = screen.getByRole("button", { name: "Inspect Hot surrounding matter evidence" });
    const lensing = screen.getByRole("button", { name: "Inspect Gravitational lensing evidence" });
    const gravitationalWaves = screen.getByRole("button", { name: "Inspect Gravitational waves evidence" });

    expect(stellarOrbits.getAttribute("aria-pressed")).toBe("true");
    expect(panel.textContent).toContain("Track a star’s position across the sky");

    fireEvent.click(surroundingMatter);
    expect(surroundingMatter.getAttribute("aria-pressed")).toBe("true");
    expect(stellarOrbits.getAttribute("aria-pressed")).toBe("false");
    expect(panel.textContent).toContain("Hot gas alone does not prove");

    fireEvent.click(lensing);
    expect(lensing.getAttribute("aria-pressed")).toBe("true");
    expect(panel.textContent).toContain("does not identify the foreground object as a black hole");

    fireEvent.click(gravitationalWaves);
    expect(gravitationalWaves.getAttribute("aria-pressed")).toBe("true");
    expect(panel.textContent).toContain("compare the measured waveform");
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
