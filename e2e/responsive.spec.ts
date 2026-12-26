import { expect, test } from "@playwright/test";

const responsiveViewports = [
  { width: 320, height: 740, label: "small mobile" },
  { width: 360, height: 780, label: "mobile" },
  { width: 390, height: 844, label: "large mobile" },
  { width: 768, height: 1024, label: "tablet portrait" },
  { width: 1024, height: 768, label: "tablet landscape" },
  { width: 1440, height: 900, label: "desktop" },
];

for (const viewport of responsiveViewports) {
  test(`renders without horizontal overflow on ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /a window into extreme gravity/i }),
    ).toBeVisible();
    const hero = page.locator("#overview");
    await expect(hero.getByRole("link", { name: /enter the laboratory/i })).toBeVisible();

    const rendererReady = page.locator("#black-hole-simulation")
      .getByText(/three\.js \/ webgl 2 · real-time 3d/i);
    const rendererUnavailable = page.locator("#black-hole-simulation")
      .getByRole("status", { name: /3d graphics unavailable/i });
    await expect(rendererReady.or(rendererUnavailable)).toBeVisible({ timeout: 20_000 });

    if (await rendererUnavailable.isVisible()) {
      const details = await rendererUnavailable.innerText();
      throw new Error(`WebGL 2 failed to initialize at ${viewport.width}px: ${details}`);
    }

    await expect(rendererReady).toBeVisible();

    const navigation = page.getByRole("navigation", { name: "Main navigation" });
    await expect(navigation).toBeVisible();
    await expect(navigation.getByRole("link", { name: "Learn" })).toBeVisible();
    await expect(navigation.getByRole("link", { name: "Laboratory" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Schwarzschild Explorer" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Photon Sphere Experiment" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Weak-Field Gravitational Lensing" })).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      viewportWidth: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
    }));

    expect(
      dimensions.documentWidth,
      `unexpected horizontal overflow at ${viewport.width}px`,
    ).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  });
}

test("adds a restrained cinematic atmosphere without extra rendering layers", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const hero = page.locator("#overview");
  const atmosphere = await hero.locator(".hero-atmosphere").evaluate((element) => ({
    dots: getComputedStyle(element, "::before").backgroundImage,
    pointerEvents: getComputedStyle(element, "::before").pointerEvents,
    drift: getComputedStyle(element, "::after").animationName,
  }));
  const imageEffects = await hero.locator(".hero-observation-frame").evaluate((element) => ({
    corona: getComputedStyle(element, "::before").animationName,
    vignetteZ: getComputedStyle(element, "::after").zIndex,
  }));

  expect(atmosphere.dots).toContain("radial-gradient");
  expect(atmosphere.pointerEvents).toBe("none");
  expect(atmosphere.drift).toBe("hero-atmosphere-drift");
  expect(imageEffects.corona).toBe("hero-corona-breathe");
  expect(imageEffects.vignetteZ).toBe("2");
  await expect(hero.locator("canvas")).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  const reducedMotion = await hero.evaluate((element) => ({
    atmosphere: getComputedStyle(element.querySelector(".hero-atmosphere")!, "::after").animationName,
    corona: getComputedStyle(element.querySelector(".hero-observation-frame")!, "::before").animationName,
    content: getComputedStyle(element.querySelector(".hero-content")!).animationName,
    image: getComputedStyle(element.querySelector(".hero-observation img")!).animationName,
    footline: getComputedStyle(element.querySelector(".hero-footline")!).animationName,
  }));

  expect(reducedMotion).toEqual({
    atmosphere: "none",
    corona: "none",
    content: "none",
    image: "none",
    footline: "none",
  });
});

test("keeps the decorative observation hero separate from the interactive laboratory", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const hero = page.locator("#overview");
  await expect(hero.getByRole("heading", { name: /a window into extreme gravity/i })).toBeVisible();
  await expect(hero.getByRole("img", { name: /event horizon telescope observation of m87/i })).toBeVisible();
  await expect(hero.getByRole("link", { name: /enter the laboratory/i })).toHaveAttribute("href", "#laboratory");
  await expect(hero.locator(".scene-viewport")).toHaveCount(0);
  await expect(hero.locator("canvas[data-renderer='three-webgl2']")).toHaveCount(0);

  const simulation = page.locator("#black-hole-simulation");
  await expect(simulation.locator(".scene-viewport canvas[data-renderer='three-webgl2']")).toBeVisible();
});

test("reflows the cinematic opening for narrow screens without image and copy collisions", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");

  const hero = page.locator("#overview");
  const widths = [320, 360, 390, 430];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(
      () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
    );

    const layout = await hero.evaluate((element) => {
      const observation = element.querySelector(".hero-observation")!;
      const frame = element.querySelector(".hero-observation-frame")!;
      const copy = element.querySelector(".hero-content")!;
      const heading = element.querySelector("h1")!;
      const cta = element.querySelector(".hero-cta")!;
      const footline = element.querySelector(".hero-footline")!;
      const image = element.querySelector(".hero-observation img")!;

      return {
        observationBottom: observation.getBoundingClientRect().bottom,
        copyTop: copy.getBoundingClientRect().top,
        headingLeft: heading.getBoundingClientRect().left,
        headingRight: heading.getBoundingClientRect().right,
        headingWidth: heading.clientWidth,
        headingScrollWidth: heading.scrollWidth,
        ctaBottom: cta.getBoundingClientRect().bottom,
        footlineTop: footline.getBoundingClientRect().top,
        frameHeight: frame.getBoundingClientRect().height,
        imageFit: getComputedStyle(image).objectFit,
      };
    });

    expect(
      layout.observationBottom,
      `the M87* observation must sit above the copy at ${width}px`,
    ).toBeLessThanOrEqual(layout.copyTop + 1);
    expect(
      layout.headingLeft,
      `the hero heading must remain inside the viewport at ${width}px`,
    ).toBeGreaterThanOrEqual(0);
    expect(
      layout.headingRight,
      `the hero heading must not overflow the viewport at ${width}px`,
    ).toBeLessThanOrEqual(width + 1);
    expect(
      layout.headingScrollWidth,
      `the hero heading must not overflow its own column at ${width}px`,
    ).toBeLessThanOrEqual(layout.headingWidth + 1);
    expect(layout.frameHeight).toBeGreaterThanOrEqual(200);
    expect(layout.imageFit).toBe("cover");
    expect(
      layout.ctaBottom,
      `the call to action must not collide with the lower hero footline at ${width}px`,
    ).toBeLessThanOrEqual(layout.footlineTop + 1);
  }
});

test("keeps the laboratory simulation title above its 3D viewport on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");

  const simulation = page.locator("#black-hole-simulation");
  const copy = simulation.locator(".exploration-copy");
  const scene = simulation.locator(".scene-viewport");

  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(
      () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
    );

    const copyBounds = await copy.boundingBox();
    const sceneBounds = await scene.boundingBox();
    const layout = await simulation.locator(".exploration-stage").evaluate((element) => ({
      display: getComputedStyle(element).display,
      scenePosition: getComputedStyle(element.querySelector(".scene-viewport")!).position,
    }));

    expect(copyBounds, `simulation heading should be measurable at ${width}px`).not.toBeNull();
    expect(sceneBounds, `simulation viewport should be measurable at ${width}px`).not.toBeNull();
    expect(layout.display, `simulation stage must use grid at ${width}px`).toBe("grid");
    expect(layout.scenePosition, `simulation canvas must take part in layout at ${width}px`).toBe("relative");
    expect(
      copyBounds!.y + copyBounds!.height + 8,
      `simulation heading overlaps the 3D viewport at ${width}px`,
    ).toBeLessThanOrEqual(sceneBounds!.y);
    expect(
      sceneBounds!.height,
      `3D simulation viewport is too short at ${width}px`,
    ).toBeGreaterThanOrEqual(320);
  }
});

test("compiles and runs the Schwarzschild GPU ray-tracing pass inside the laboratory", async ({ page }) => {
  const shaderErrors: string[] = [];
  const runtimeErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error" && /WebGLProgram|Shader Error|GLSL/i.test(message.text())) {
      shaderErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const simulation = page.locator("#black-hole-simulation");
  const canvas = simulation.locator(".scene-viewport canvas[data-renderer='three-webgl2']");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute("data-lensing", "schwarzschild-null-geodesic-rk4");
  await expect(simulation.getByRole("button", { name: "Lensing ON" })).toBeVisible();

  // Allow the first WebGL frames and lazy shader compilation to complete.
  await page.waitForTimeout(1200);

  expect(shaderErrors, "the ray-tracing shader must compile without GLSL errors").toEqual([]);
  expect(runtimeErrors, "the scene must not raise runtime exceptions").toEqual([]);
});

test("provides a visible keyboard skip link to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await skipLink.click();
  await expect(page).toHaveURL(/#overview$/);
});

test("opens the Black Hole Anatomy section from the main navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Anatomy" })
    .click();

  await expect(
    page.getByRole("heading", { name: /a black hole is not a solid object/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: /characteristic radii around a schwarzschild black hole/i }),
  ).toBeVisible();
});

test("follows the learning path from introduction to the laboratory", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Learn" })
    .click();

  await expect(
    page.getByRole("heading", { name: "A black hole is a region of spacetime." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Gravitational waves" }),
  ).toBeVisible();

  await page.getByRole("link", { name: /explore black hole anatomy/i }).click();
  await expect(
    page.getByRole("heading", { name: /a black hole is not a solid object/i }),
  ).toBeVisible();

  await page.getByRole("link", { name: /explore the schwarzschild model/i }).click();
  await expect(
    page.getByRole("heading", { name: "Schwarzschild Explorer" }),
  ).toBeVisible();
});

test("updates Schwarzschild outputs when the mass changes", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const massInput = page.locator("#black-hole-mass");
  await massInput.fill("20");

  await expect(
    page.locator("#schwarzschild-explorer").getByLabel("Schwarzschild radius in kilometres"),
  ).toContainText("59.07");

  await expect(
    page.locator("#schwarzschild-explorer").getByLabel("Photon-sphere radius in kilometres"),
  ).toContainText("88.6");
});

test("rejects an out-of-range mass without showing stale results", async ({ page }) => {
  await page.goto("/");

  const massInput = page.locator("#black-hole-mass");
  await massInput.fill("-5");

  await expect(
    page.getByRole("status").filter({
      hasText: /enter a finite mass between/i,
    }),
  ).toBeVisible();

  await expect(
    page.locator("#schwarzschild-explorer").getByLabel("Schwarzschild radius in kilometres"),
  ).toHaveText("—km");
});

test("classifies photon capture, the critical orbit, and scattering", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const betaInput = page.getByLabel("Dimensionless impact parameter β");
  const outcome = page.getByRole("status", { name: "Photon outcome" });

  await expect(outcome).toContainText("Critical trajectory");

  await betaInput.fill("0.5");
  await expect(outcome).toContainText("Photon captured");

  await betaInput.fill("1.5");
  await expect(outcome).toContainText("Photon scattered");
});

test("updates the weak-field lensing estimate and approximation guidance", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const lensing = page.locator("#weak-field-lensing-experiment");
  const qInput = lensing.getByRole("spinbutton", {
    name: "Impact parameter in Schwarzschild radii",
  });

  await expect(
    lensing.getByRole("status", { name: "Deflection angle in radians" }),
  ).toContainText("0.02");
  await expect(
    lensing.getByRole("status", { name: "Approximation validity guidance" }),
  ).toContainText("Within conservative reference range");

  await qInput.fill("50");

  await expect(
    lensing.getByRole("status", { name: "Deflection angle in radians" }),
  ).toContainText("0.04");
  await expect(
    lensing.getByRole("status", { name: "Approximation validity guidance" }),
  ).toContainText("Outside conservative reference range");
});

test("lets visitors operate the ray-tracing simulation without edit-mode orbit guides", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const simulation = page.locator("#black-hole-simulation");
  const canvas = simulation.locator(".scene-viewport canvas[data-renderer='three-webgl2']");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute("data-lensing", "schwarzschild-null-geodesic-rk4");
  await canvas.focus();
  await expect(canvas).toBeFocused();
  await canvas.press("ArrowRight");
  await canvas.press("Home");

  await expect(simulation.getByRole("button", { name: "Lensing ON" })).toHaveAttribute("aria-pressed", "true");
  await simulation.getByRole("button", { name: "Lensing ON" }).click();
  await expect(simulation.getByRole("button", { name: "Lensing OFF" })).toHaveAttribute("aria-pressed", "false");
  await simulation.getByRole("button", { name: "Lensing OFF" }).click();
  await expect(simulation.getByRole("button", { name: "Lensing ON" })).toHaveAttribute("aria-pressed", "true");

  await expect(simulation.getByRole("button", { name: "Pause camera orbit" })).toBeVisible();
  await simulation.getByRole("button", { name: "Pause camera orbit" }).click();
  await expect(simulation.getByRole("button", { name: "Auto camera orbit" })).toHaveAttribute("aria-pressed", "false");

  await simulation.getByRole("button", { name: "EVENT HORIZON" }).click();
  await expect(
    simulation.getByRole("heading", { name: "Event horizon", exact: true }),
  ).toBeVisible();
  await expect(simulation.getByText("1.0 rₛ")).toBeVisible();
  await expect(simulation.getByRole("button", { name: /show orbits|hide orbits/i })).toHaveCount(0);

  const zoom = simulation.getByRole("slider", { name: "Scene zoom" });
  await zoom.focus();
  await zoom.press("ArrowRight");
  await expect(zoom).toHaveValue("1.01");

  await simulation.getByRole("button", { name: /reset view/i }).click();
  await expect(zoom).toHaveValue("1");
});
test("keeps the observatory journey readable and connected across screen sizes", async ({ page }) => {
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const bridge = page.getByRole("region", { name: "Your journey through the observatory" });
    const steps = bridge.locator(".observatory-step");
    await expect(steps).toHaveCount(3);

    const layout = await bridge.locator(".observatory-journey").evaluate((element) => ({
      columns: getComputedStyle(element).gridTemplateColumns.split(" ").length,
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));

    expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth);
    expect(layout.columns).toBe(width <= 620 ? 1 : 3);

    await expect(bridge.getByRole("link", { name: /begin with evidence/i })).toHaveAttribute("href", "#introduction");
    await expect(bridge.getByRole("link", { name: /read the structure/i })).toHaveAttribute("href", "#anatomy");
    await expect(bridge.getByRole("link", { name: /test the models/i })).toHaveAttribute("href", "#laboratory");
  }
});

test("lets visitors inspect evidence channels and keeps the analysis panel responsive", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");

  const introduction = page.locator("#introduction");
  const panel = introduction.getByRole("region", { name: "Selected evidence analysis" });
  const stellarOrbits = introduction.getByRole("button", {
    name: "Inspect Stellar orbits evidence",
  });
  const surroundingMatter = introduction.getByRole("button", {
    name: "Inspect Hot surrounding matter evidence",
  });

  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });

    await stellarOrbits.focus();
    await stellarOrbits.press("Enter");
    await expect(stellarOrbits).toHaveAttribute("aria-pressed", "true");
    await expect(panel).toContainText("Track a star’s position across the sky");

    await surroundingMatter.focus();
    await surroundingMatter.press("Enter");
    await expect(surroundingMatter).toHaveAttribute("aria-pressed", "true");
    await expect(stellarOrbits).toHaveAttribute("aria-pressed", "false");
    await expect(panel).toContainText("Hot gas alone does not prove");

    const layout = await panel.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      return {
        left: bounds.left,
        right: bounds.right,
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
      };
    });

    expect(layout.left).toBeGreaterThanOrEqual(0);
    expect(layout.right).toBeLessThanOrEqual(layout.viewportWidth + 1);
    expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);
  }
});


test("connects anatomy concepts to the matching laboratory experiments", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const transition = page.getByRole("region", {
    name: "From black-hole anatomy to laboratory experiments",
  });
  await expect(transition.getByRole("heading", { name: /you know the structure/i })).toBeVisible();
  await expect(transition.getByRole("link", { name: /open schwarzschild explorer/i })).toHaveAttribute("href", "#schwarzschild-explorer");
  await expect(transition.getByRole("link", { name: /open photon sphere experiment/i })).toHaveAttribute("href", "#photon-sphere-experiment");
  await expect(transition.getByRole("link", { name: /open lensing experiment/i })).toHaveAttribute("href", "#weak-field-lensing-experiment");
  await expect(transition.getByRole("link", { name: /enter 3d simulation/i })).toHaveAttribute("href", "#black-hole-simulation");

  const dimensions = await transition.evaluate((element) => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
    cardCount: element.querySelectorAll(".experiment-path-card").length,
    columns: getComputedStyle(element.querySelector(".experiment-path-grid")!).gridTemplateColumns.split(" ").length,
  }));
  expect(dimensions.cardCount).toBe(4);
  expect(dimensions.columns).toBe(1);
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
});
