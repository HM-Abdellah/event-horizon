# Schwarzschild Weak-Field Lensing — Scientific Specification

**Status:** Scientific contract for the first-order point-mass experiment.  
**Phase:** 2 — Interactive Physics Laboratory  
**Model:** Isolated point mass in the weak-field, small-deflection regime.

## 1. Purpose

Estimate the leading-order general-relativistic deflection angle for an incoming light ray passing an isolated point mass. This experiment is deliberately separate from the photon-sphere capture/scattering classifier.

It calculates one asymptotic deflection-angle estimate. It does not integrate a null geodesic, calculate a closest-approach orbit, solve a lens equation, or produce an image.

## 2. Assumptions and scope

- The lens is an isolated, static, spherically symmetric point mass.
- The exterior geometry is approximated in the weak-field limit.
- The ray is treated as nearly straight when evaluating the leading-order deflection.
- The impact parameter is the asymptotic transverse offset of the unperturbed incoming ray; it is not generally the exact coordinate distance of closest approach.
- The deflection angle is small and measured in radians.
- No spin, plasma, accretion flow, external matter, finite source distance, cosmological geometry, or multiple-lens effects are included.

## 3. Equations and units

Let μ = GM be the gravitational parameter in m³ s⁻², c the speed of light in m s⁻¹, and b the asymptotic impact parameter in metres.

The Schwarzschild radius is:

r_s = 2μ/c²

The leading-order general-relativistic deflection angle is:

α ≈ 4μ/(bc²) = 2r_s/b

The result is dimensionless and is interpreted in radians. The arcsecond conversion is:

α_arcsec = α_rad × 180/π × 3600

Define the dimensionless impact distance:

q = b/r_s

Then:

α ≈ 2/q

This makes explicit that, at fixed q, the leading-order angle is independent of lens mass, while the physical impact parameter scales linearly with mass.

## 4. Approximation validity and UI guardrail

The approximation requires b >> r_s, equivalently q >> 1, and a small deflection angle. It must not be presented as a strong-field result.

The interactive UI uses q ≥ 100 as a **conservative educational reference range**. This is a display guardrail, not a universal physical boundary and not a rigorous error bound. For q < 100, the first-order value may still be calculated for comparison, but the interface displays a caution that it lies outside the chosen conservative range.

The graph and outputs must continue to identify the result as a leading-order estimate. No computed value is labelled exact.

Strong-field deflection, near-photon-sphere winding, and actual photon trajectories require a separate null-geodesic calculation and numerical integration, planned for Phase 3.

## 5. Input and numerical policy

- Mass input uses the existing IAU nominal solar-mass-parameter conversion.
- The UI mass range follows the established experiment convention: 0.1 to 10⁹ nominal solar masses.
- The UI control uses q = b/r_s over 10 to 1000, so the impact parameter is derived as b = q r_s.
- The Scientific Core accepts positive finite μ and b and rejects invalid or non-representable results.
- JavaScript number (IEEE 754 binary64) is used. No arbitrary-precision claim is made.
- The first-order formula is evaluated from 2r_s/b to reuse the already calculated Schwarzschild radius and avoid duplicating constants.
- Display rounding never feeds back into the calculation.

## 6. Reference checks

For any valid mass and q = b/r_s:

- α_rad = 2/q.
- At q = 100, α = 0.02 rad.
- At q = 1000, α = 0.002 rad.
- Doubling the mass at fixed q doubles r_s and b, while leaving α unchanged.
- Doubling b at fixed mass halves the leading-order deflection.

These are mathematical invariants of the implemented leading-order model, not observational measurements.

## 7. Required tests

- Check the q = 100 and q = 1000 reference angles.
- Check the equivalent forms 4μ/(bc²) and 2r_s/b.
- Check mass scaling at fixed q.
- Check inverse scaling with impact parameter.
- Reject zero, negative, NaN, and infinite inputs.
- Reject non-finite or non-positive derived outputs.

## 8. Visualization contract

- The graph plots calculated leading-order deflection angle against q = b/r_s on logarithmic axes.
- A live marker identifies the selected input.
- Axes show units and logarithmic tick values.
- A text/table equivalent provides representative computed values.
- The chart must not depict a photon trajectory or imply that its curve is a spacetime path.
- The conservative-range guardrail and its limitations remain visible.

## 9. References

1. Martin Kilbinger, *Weak Gravitational Lensing*, Part I: Principles of Gravitational Lensing. The point-mass derivation uses the weak-field potential and Born approximation and obtains α = 4GM/(c²b).  
   https://www.cosmostat.org/wp-content/uploads/2017/06/wl_partI_day1.pdf

2. California Institute of Technology, Astronomy 1, Lecture 20: Gravitational Lensing. States the point-mass expression α = 4GM/(bc²) and its weak-field condition b >> r_s.  
   https://sites.astro.caltech.edu/ay1/Ay1_Lec20.pdf

3. David Tong, *General Relativity*, §1.3.5, “Light Bending”. Discusses the Schwarzschild light-deflection result and distinguishes the weak-deflection regime from strong-field behavior.  
   https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S1.html

4. Narayan and Bartelmann, *Lectures on Gravitational Lensing*, chapter 2, point-mass deflection derivation.  
   https://www.mpa-garching.mpg.de/~bartelmann/Gravitational_Lensing/grav_lensing.pdf
