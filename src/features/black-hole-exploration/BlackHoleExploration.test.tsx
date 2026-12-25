import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BlackHoleExploration from "./BlackHoleExploration";

describe("BlackHoleExploration", () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("introduces the interactive Schwarzschild scene and its honest visual scope", () => {
    render(<BlackHoleExploration />);

    expect(screen.getByRole("heading", { name: /beyond the event horizon/i })).toBeTruthy();
    expect(screen.getByLabelText(/interactive three-dimensional schematic/i)).toBeTruthy();
    expect(screen.getByRole("link", { name: /explore the concepts/i })).toBeTruthy();
    expect(screen.getByText(/schwarzschild spacetime \/ conceptual view/i)).toBeTruthy();
    expect(screen.getByText(/not a fluid simulation or relativistic ray-tracing result/i)).toBeTruthy();
  });

  it("lets visitors inspect the main Schwarzschild regions", () => {
    render(<BlackHoleExploration />);

    fireEvent.click(screen.getByRole("button", { name: /event horizon/i }));
    expect(screen.getByRole("heading", { name: "Event horizon" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "ISCO" }));
    expect(screen.getByRole("heading", { name: "Innermost stable circular orbit" })).toBeTruthy();
    expect(screen.getByText("3.0 rₛ")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "ACCRETION DISK" }));
    expect(screen.getByRole("heading", { name: "Accretion disk" })).toBeTruthy();
    expect(screen.getByText("3.8 rₛ")).toBeTruthy();
    expect(screen.getByText(/this artistic particle field is a visual model, not a hydrodynamic simulation/i)).toBeTruthy();
  });

  it("exposes working orbit, marker, zoom, and reset controls", () => {
    render(<BlackHoleExploration />);

    const orbitButton = screen.getByRole("button", { name: "Pause orbit" });
    fireEvent.click(orbitButton);
    expect(screen.getByRole("button", { name: "Auto orbit" }).getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "Hide orbits" }));
    expect(screen.getByRole("button", { name: "Show orbits" }).getAttribute("aria-pressed")).toBe("false");

    fireEvent.change(screen.getByRole("slider", { name: "Scene zoom" }), { target: { value: "1.3" } });
    expect((screen.getByRole("slider", { name: "Scene zoom" }) as HTMLInputElement).value).toBe("1.3");

    fireEvent.click(screen.getByRole("button", { name: /reset view/i }));
    expect((screen.getByRole("slider", { name: "Scene zoom" }) as HTMLInputElement).value).toBe("1");
  });
});
