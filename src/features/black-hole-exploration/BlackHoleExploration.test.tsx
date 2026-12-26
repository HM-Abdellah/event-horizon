import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BlackHoleExploration from "./BlackHoleExploration";

const sceneMock = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock("./BlackHoleScene3D.js", () => ({
  createBlackHoleScene: sceneMock.create,
}));

describe("BlackHoleExploration", () => {
  let controller: {
    setAutoRotate: ReturnType<typeof vi.fn>;
    setLensing: ReturnType<typeof vi.fn>;
    setZoom: ReturnType<typeof vi.fn>;
    reset: ReturnType<typeof vi.fn>;
    dispose: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    controller = {
      setAutoRotate: vi.fn(),
      setLensing: vi.fn(),
      setZoom: vi.fn(),
      reset: vi.fn(),
      dispose: vi.fn(),
    };
    sceneMock.create.mockReset();
    sceneMock.create.mockReturnValue(controller);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the ray-tracing experiment inside its own laboratory section", async () => {
    render(<BlackHoleExploration />);

    expect(
      screen.getByRole("heading", { name: /schwarzschild ray tracing/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("group", { name: /interactive real-time 3d black-hole scene/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /open the next experiment/i }),
    ).toBeTruthy();
    expect(await screen.findByText(/three\\.js \\/ webgl 2 · real-time 3d/i)).toBeTruthy();
    expect(
      screen.getByText(/gpu pass numerically integrates the schwarzschild null-geodesic orbit equation/i),
    ).toBeTruthy();
    expect(screen.getByText(/not a grmhd plasma simulation/i)).toBeTruthy();
    expect(sceneMock.create).toHaveBeenCalledTimes(1);
  });

  it("lets visitors inspect Schwarzschild regions without drawing edit-mode orbit guides", async () => {
    render(<BlackHoleExploration />);
    await screen.findByText(/three\\.js \\/ webgl 2/i);

    fireEvent.click(screen.getByRole("button", { name: /event horizon/i }));
    expect(screen.getByRole("heading", { name: "Event horizon" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "ISCO" }));
    expect(screen.getByRole("heading", { name: "Innermost stable circular orbit" })).toBeTruthy();
    expect(screen.getByText("3.0 rₛ")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "ACCRETION DISK" }));
    expect(screen.getByRole("heading", { name: "Accretion disk" })).toBeTruthy();
    expect(screen.getByText(/disk is rendered through traced light paths/i)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /show orbits|hide orbits/i })).toBeNull();
  });

  it("connects camera, lensing, zoom, and reset controls to the 3D scene", async () => {
    render(<BlackHoleExploration />);
    await screen.findByText(/three\\.js \\/ webgl 2/i);

    fireEvent.click(screen.getByRole("button", { name: "Pause camera orbit" }));
    expect(
      screen.getByRole("button", { name: "Auto camera orbit" }).getAttribute("aria-pressed"),
    ).toBe("false");
    expect(controller.setAutoRotate).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByRole("button", { name: "Lensing ON" }));
    expect(screen.getByRole("button", { name: "Lensing OFF" }).getAttribute("aria-pressed")).toBe("false");
    expect(controller.setLensing).toHaveBeenCalledWith(false);
    fireEvent.click(screen.getByRole("button", { name: "Lensing OFF" }));
    expect(controller.setLensing).toHaveBeenLastCalledWith(true);

    fireEvent.change(screen.getByRole("slider", { name: "Scene zoom" }), {
      target: { value: "1.3" },
    });
    expect((screen.getByRole("slider", { name: "Scene zoom" }) as HTMLInputElement).value).toBe("1.3");
    expect(controller.setZoom).toHaveBeenCalledWith(1.3);

    fireEvent.click(screen.getByRole("button", { name: /reset view/i }));
    expect((screen.getByRole("slider", { name: "Scene zoom" }) as HTMLInputElement).value).toBe("1");
    expect(controller.reset).toHaveBeenCalledTimes(1);
  });

  it("explains when WebGL 2 cannot be initialized instead of faking a 3D scene", async () => {
    sceneMock.create.mockImplementationOnce(() => {
      throw new Error("WebGL 2 unavailable");
    });

    render(<BlackHoleExploration />);

    expect(
      await screen.findByRole("status", { name: /3d graphics unavailable/i }),
    ).toBeTruthy();
  });
});
