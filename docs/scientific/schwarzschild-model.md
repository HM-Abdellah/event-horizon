# Schwarzschild Model — Scientific Specification

**Model:** Ideal Schwarzschild black hole  
**Implementation:** TypeScript, IEEE 754 binary64 (JavaScript number)  
**Status:** First computational vertical slice

## Scope and assumptions

This implementation models the ideal Schwarzschild solution:

- Spherically symmetric.
- Non-rotating.
- Uncharged.
- Isolated vacuum solution.

It does not model accretion flows, magnetic fields, a surrounding environment, rotating (Kerr) black holes, or photon trajectories. The radial diagram in the interface is a schematic of radius ratios, not a spacetime embedding or ray-tracing result.

The Hawking temperature is a semiclassical theoretical result for an ideal Schwarzschild black hole, conventionally described for an observer at infinity. It is not presented as a direct measurement of thermal emission from an astrophysical black hole.

## Input convention

The interface accepts **nominal solar mass units**, written here as mathcal M_sun^N.

The IAU 2015 nominal solar mass parameter is:

(GM)_sun^N = 1.3271244 × 10^20 m^3 s^-2.

For an input value m_N, the model uses:

μ = GM = m_N (GM)_sun^N.

This uses the IAU nominal conversion factor directly. It intentionally avoids converting the nominal solar unit into kilograms with a rounded solar mass and then multiplying by the measured G again. The nominal parameter is a conversion convention; it must not be confused with a measurement of the Sun's actual gravitational parameter.

## Equations

Let μ = GM, c be the speed of light, ħ = h/(2π), and k_B be the Boltzmann constant.

### Schwarzschild radius

r_s = 2GM/c^2 = 2μ/c^2.

### Photon-sphere radius

For the Schwarzschild solution, the circular photon orbit is at:

r_ph = 3GM/c^2 = 3μ/c^2 = 3r_s/2.

The photon sphere is outside the event horizon. The circular null orbit is unstable.

### Hawking temperature

T_H = ħc^3/(8πGMk_B) = ħc^3/(8πμk_B).

The second form follows by substituting μ = GM.

## Constants and sources

| Constant | Value | Unit | Convention |
|---|---:|---|---|
| c | 299,792,458 | m s^-1 | Exact SI defining constant |
| h | 6.62607015 × 10^-34 | J s | Exact SI defining constant |
| k_B | 1.380649 × 10^-23 | J K^-1 | Exact SI defining constant |
| G | 6.67430 × 10^-11 | m^3 kg^-1 s^-2 | CODATA 2022 recommended value; relative standard uncertainty 2.2 × 10^-5 |
| (GM)_sun^N | 1.3271244 × 10^20 | m^3 s^-2 | IAU 2015 nominal conversion constant |

Primary references:

1. NIST, CODATA recommended values of the fundamental physical constants: 2022: https://physics.nist.gov/cuu/pdf/RevModPhys.97.025002.pdf
2. BIPM, The International System of Units (SI): Defining constants: https://www.bipm.org/en/measurement-units/si-defining-constants
3. IAU 2015 Resolution B3, recommended nominal conversion constants: https://www.iau.org/static/resolutions/IAU2015_English.pdf

## Reference case

For one nominal solar mass unit, using the constants above, the implementation should produce approximately:

| Output | Reference value |
|---|---:|
| Schwarzschild radius | 2.9532500761 km |
| Photon-sphere radius | 4.4298751142 km |
| Hawking temperature | 6.170260411 × 10^-8 K |

These are calculated reference values for the stated conventions, not separately measured astronomical observations.

## Numerical and input policy

- Internal radius unit: metre.
- Internal temperature unit: kelvin.
- The public input conversion accepts only positive, finite values.
- The UI range is 0.1 to 1,000,000,000 nominal solar mass units.
- The model calculation function itself is not restricted to the UI range; it rejects values whose outputs are non-finite or not representable as positive JavaScript numbers.
- JavaScript number is IEEE 754 binary64. No arbitrary-precision claim is made.
- Display formatting is separate from the underlying calculation.

## Validation

The automated tests cover:

- IAU nominal solar parameter conversion.
- The one-nominal-solar-mass reference case.
- The radius ratio r_ph/r_s = 1.5.
- Inverse scaling of Hawking temperature with GM.
- Rejection of zero, negative, NaN, and infinite inputs.

A passing software test does not replace scientific review of the model assumptions or source equations.
