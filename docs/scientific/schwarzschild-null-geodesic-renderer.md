# Schwarzschild Null-Geodesic Renderer — Scientific Specification

**Status:** First real-time GPU implementation; independent reference solver and numerical tests added. Shader/device acceptance is pending.  
**Model:** Static, non-rotating Schwarzschild spacetime.  
**Purpose:** Trace camera rays through the exterior spacetime and visualize capture, scattering, photon-ring behavior, and intersections with a simplified equatorial emitting disk.

## 1. Scope and coordinate conventions

The renderer uses geometric units (G=c=1) and normalizes the Schwarzschild radius to:

[
r_s = 2M = 1.
]

All radii and impact parameters in the renderer are therefore expressed in units of (r_s). The model assumes a non-rotating, uncharged, spherically symmetric black hole. It does not represent Kerr spacetime.

Spherical symmetry means each null geodesic lies in a plane through the black-hole centre. The ray can therefore be integrated using a two-dimensional orbit equation in an orbital plane, even though the camera and displayed scene are three-dimensional.

## 2. Null-geodesic orbit equation

Let (u=1/r), where (r) is the Schwarzschild areal radius, and let (phi) be the azimuthal coordinate in the ray's orbital plane. The Schwarzschild null-geodesic equation is:

[
rac{d^2u}{dphi^2}+u=rac{3}{2}r_su^2.
]

The corresponding first integral for impact parameter (b=L/E), defined at infinity, is:

[
left(rac{du}{dphi}ight)^2
=rac{1}{b^2}-u^2+r_su^3.
]

The critical impact parameter and photon-sphere radius are:

[
r_{ph}=rac{3}{2}r_s,
qquad
b_{crit}=rac{3sqrt{3}}{2}r_s.
]

The reference TypeScript solver starts a ray at a finite observer radius (default (r_{obs}=18r_s)). Its initial radial derivative is selected from the positive square root of the first integral for an inward ray with increasing (u).

## 3. Numerical integration

The independent Scientific Core reference solver integrates the first-order system with classical fourth-order Runge–Kutta (RK4). Its default angular step is (0.025) radians, halved when (u>0.35/r_s) to improve resolution closer to the photon sphere. A caller-supplied step and maximum-step budget are validated.

The GPU shader uses the same orbit equation and a two-regime variable angular step:

- Desktop: (0.025) radians outside the near-field region and (0.0125) radians when (u>0.35/r_s), with a maximum of 1024 steps.
- Narrow viewports: the two steps are scaled by 1.6 and the maximum is 512 steps to limit mobile GPU workload.

This is a fixed, piecewise step policy, not an error-estimating adaptive integrator. The TypeScript solver is the independent reference; shader output must be compared against it as GPU precision and step policy evolve.

## 4. Outcome classification

The reference solver returns one of three outcomes:

- **Captured:** the inverse radius reaches a numerical cutoff close to the event horizon.
- **Escaped:** the ray reaches a large-radius cutoff while moving outward.
- **Near-critical:** the configured step budget is exhausted before either termination condition.

These cutoffs are numerical termination rules, not alternative definitions of the event horizon. A near-critical result must not be silently relabelled as captured or escaped.

The renderer converts a camera pixel into a local impact parameter using the observer's radius, the ray's tangential direction, and the Schwarzschild lapse factor. It then integrates the ray in its orbital plane. Equatorial-plane crossings are tested for intersection with the emitting disk annulus. The first crossing whose radius lies inside the configured disk radii is used as the emission point.

## 5. Disk appearance and relativistic transfer

The ray-traced image contains a procedural, time-varying disk emission pattern. Its radial emissivity is based on a simplified Newtonian zero-torque thin-disk profile:

[
F(r)propto r^{-3}left(1-sqrt{rac{r_{in}}{r}}ight).
]

The shader additionally applies approximate gravitational-redshift and special-relativistic Doppler-brightness factors to the emitted intensity. These terms are simplified visual transfer factors; they are not a full covariant radiative-transfer solution.

Turbulent filaments, hot spots, the background nebula, and stars are procedural graphics. They are not outputs of a plasma or fluid simulation.

## 6. GPU rendering architecture

The ray-tracing fragment shader renders to a reduced-resolution transparent WebGL render target. Desktop targets are capped at 560 × 315 pixels; narrow viewports use a more aggressive 320 × 240 cap and a lower step budget. The result is linearly upscaled and composited over the Three.js scene. This reduces per-frame fragment workload but also softens fine image detail on phones. A UI control can disable the ray-tracing composite to compare the underlying geometric scene.

The GPU pass and the Three.js reference meshes serve different purposes:
- The GPU pass generates the ray-traced image: curved background directions, capture shadow, and disk emission seen along traced rays.
- The Three.js meshes provide the navigable scene, geometric reference markers, star-field depth cues, and educational spatial context.

## 7. Explicit limitations

This implementation is **not a complete black-hole simulation**:

- The spacetime is Schwarzschild; black-hole spin and Kerr frame dragging are not included.
- The disk is a prescribed thin emitting annulus, not a hydrodynamic or GRMHD accretion flow.
- No magnetic-field evolution, plasma thermodynamics, turbulence solver, or self-consistent energy transport is calculated.
- The emission transfer is simplified; it is not a complete general-relativistic radiative-transfer calculation.
- The GPU step policy does not estimate per-ray integration error. Near-critical rays can exhaust the step budget.
- Procedural stars and emission structure are visual inputs, not observational data.
- Current desktop/mobile step budgets trade numerical resolution for frame time and must be evaluated separately.

## 8. Validation requirements

The independent TypeScript reference tests cover:
- Capture below the analytic critical impact parameter.
- Escape above the critical impact parameter.
- Strong deflection and winding for a near-critical scattering ray.
- A near-critical result at the analytic critical parameter.
- Invalid observer, impact-parameter, step-size, and integration-budget inputs.
- Stability of the strong-deflection outcome when the angular step is refined.

The renderer still requires:
- GPU shader compilation checks in Chromium/WebGL 2.
- Pixel-level visual inspection at multiple camera inclinations.
- Comparison of GPU capture/scattering boundaries and strong-deflection behavior against the reference solver.
- Additional convergence tests near the critical impact parameter.
- Real Android and desktop performance checks, including frame rate, memory, heat, touch orbit, and orientation changes.

A successful shader build or visually convincing image is not by itself evidence of scientific validation.
