# Schwarzschild Photon-Sphere Experiment — Scientific Specification

**Status:** Scientific contract drafted and reference-checked; implementation pending.  
**Phase:** 2 — Interactive Physics Laboratory  
**Model:** Ideal Schwarzschild spacetime  
**Primary source:** David Tong, *General Relativity*, §1.3.5, “Light Bending”.

## 1. Purpose

This experiment studies the boundary between capture and scattering for light arriving from the asymptotically flat region of an ideal Schwarzschild black hole.

It is an analytical parameter experiment. It does **not** integrate photon trajectories or render ray tracing.

## 2. Scope and assumptions

The spacetime is the vacuum Schwarzschild solution:

- Static and spherically symmetric.
- Non-rotating and uncharged.
- No plasma, accretion flow, external matter, or dispersive medium.
- The incoming photon is treated as a test null geodesic from the asymptotically flat region.
- The impact parameter is defined asymptotically; it is not the photon's coordinate distance of closest approach.

Use the gravitational parameter `μ = GM` throughout the implementation. This matches the existing Scientific Core API and its IAU nominal-solar-mass conversion convention.

## 3. Definitions and equations

Let:

- `μ = GM` be the gravitational parameter, in m³ s⁻².
- `c` be the speed of light, in m s⁻¹.
- `r` be the Schwarzschild areal radius, in m.
- `E` be the conserved photon energy associated with the time-translation symmetry.
- `L` be the conserved angular momentum associated with rotational symmetry.
- `b = Lc/E` be the impact parameter measured for the incoming ray at infinity, in m.

Define the Schwarzschild lapse function:

`f(r) = 1 - 2μ/(rc²)`

For motion in the equatorial plane, the null-geodesic radial equation can be written:

`(1/2) (dr/dλ)² + V_eff(r) = E²/(2c²)`

with:

`V_eff(r) = L² f(r)/(2r²)`

The effective potential has its maximum where the derivative of `f(r)/r²` vanishes:

`d/dr [1/r² - 2μ/(c²r³)] = 0`

Therefore the unstable circular null orbit is at:

`r_ph = 3μ/c²`

At the critical orbit, the radial kinetic term vanishes at the maximum of the effective potential. Substituting `r_ph` into the radial equation gives:

`b_crit = Lc/E = r_ph / sqrt(f(r_ph)) = 3√3 μ/c²`

The corresponding dimensionless control parameter is:

`β = b / b_crit`

## 4. Physical classification

For a photon arriving from the asymptotically flat region:

| Condition | Outcome | Interpretation |
|---|---|---|
| `0 < β < 1` | Capture | The photon crosses the angular-momentum barrier and is captured. |
| `β = 1` | Critical | The limiting ray asymptotically approaches the unstable circular photon orbit. |
| `β > 1` | Scattering | The photon reaches an outer turning point and returns to the asymptotically flat region. |

The threshold concerns the **impact parameter at infinity**. The critical impact parameter is not the photon-sphere radius: `b_crit = √3 r_ph`.

The outcome statements above must not be generalized to arbitrary photon initial conditions inside the spacetime.

## 5. Input and numerical policy

### Model inputs

- Black-hole mass is entered in nominal solar-mass units, converted through the existing `nominalSolarMassesToGravitationalParameter` function.
- The experiment's primary control is dimensionless `β`, with a finite, strictly positive value.
- Compute `b_crit` from `μ`, then compute `b = β b_crit`.

### Critical-boundary handling

- Classify using the unrounded `β` value.
- `β < 1` is capture; `β === 1` is critical; `β > 1` is scattering.
- The value 1 is exactly representable in IEEE 754 binary64. A UI control can include 1 as an exact selectable state.
- Do not introduce an arbitrary “near-critical” tolerance band into the physical classification.
- Do not round `β` for display and then use the rounded display value for classification.
- Reject non-finite or non-positive `β` values and reject non-finite or non-positive calculated outputs.

If a later feature accepts dimensional `b` directly or numerically integrates trajectories, its error/tolerance policy must be specified separately.

## 6. Reference case and invariant checks

Using the repository's IAU 2015 nominal solar mass parameter:

`μ☉ᴺ = 1.3271244 × 10²⁰ m³ s⁻²`

and the exact SI value of `c`, the one-nominal-solar-mass reference case is:

| Quantity | Expected value |
|---|---:|
| Photon-sphere radius `r_ph` | approximately 4.429875114 km |
| Critical impact parameter `b_crit` | approximately 7.672768769 km |
| `r_ph / r_s` | 1.5 |
| `b_crit / r_ph` | √3 ≈ 1.732050808 |
| `b_crit / r_s` | 3√3/2 ≈ 2.598076211 |

These are calculated reference values for the stated nominal-mass convention, not measured astronomical values.

## 7. Required automated tests

- Match the one-nominal-solar-mass reference values within an explicitly justified floating-point tolerance.
- Verify `r_ph = 1.5 r_s`.
- Verify `b_crit = √3 r_ph`.
- Verify that doubling `μ` doubles `r_ph` and `b_crit`.
- Verify that the outcome depends on `β`, not on the selected mass: values below, equal to, and above 1 classify as capture, critical, and scattering respectively for more than one mass.
- Reject zero, negative, NaN, and infinite inputs.
- Verify that invalid or unrepresentable outputs cannot enter the UI as valid results.

## 8. Visualization contract

The initial UI may show:

- The photon-sphere radius and critical impact parameter as distinct computed quantities.
- The chosen `β` value and its capture/critical/scattering state.
- A clearly labelled explanatory schematic of the threshold.

It must not draw synthetic curved trajectories and label them as computed. Trajectory paths require the geodesic integration work planned for Phase 3.

## 9. References

1. David Tong, *General Relativity*, §1.3.5 “Light Bending”, University of Cambridge. The notes derive the Schwarzschild null effective potential, identify its maximum at `r = 3GM/c²`, explain the instability of the photon orbit, and relate capture/scattering to the energy–angular-momentum threshold.  
   https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S1.html

2. Jun Peng, Minyong Guo, and Xing-Hui Feng, “Influence of quantum correction on black hole shadows, photon rings, and lensing rings,” *Chinese Physics C* 45 (2021) 085103. The paper discusses photon-sphere and critical-impact-parameter relations for static spherical metrics; the Schwarzschild values in this specification are the classical Schwarzschild specialization.  
   https://doi.org/10.1088/1674-1137/ac06bb

3. Existing project specification: [Schwarzschild Model](schwarzschild-model.md), which defines the nominal-mass convention and physical constants reused by this experiment.
