import { useMemo, useState } from "react";
import {
  calculateSchwarzschildProperties,
  calculateSchwarzschildWeakFieldDeflection,
  nominalSolarMassesToGravitationalParameter,
} from "../../../scientific-core";
import "./WeakFieldLensingExperiment.css";

const MIN_LOG10_MASS = -1;
const MAX_LOG10_MASS = 9;
const MIN_Q = 10;
const MAX_Q = 1_000;
const CONSERVATIVE_Q = 100;
const DEFAULT_MASS = 10;
const DEFAULT_Q = 100;
const GRAPH_WIDTH = 720;
const GRAPH_HEIGHT = 270;
const GRAPH_LEFT = 76;
const GRAPH_RIGHT = 690;
const GRAPH_TOP = 24;
const GRAPH_BOTTOM = 218;

function formatDistanceKilometres(valueMeters: number): string {
  return new Intl.NumberFormat("en", {
    maximumSignificantDigits: 6,
  }).format(valueMeters / 1_000);
}

function formatAngle(value: number, maximumFractionDigits = 6): string {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits,
    maximumSignificantDigits: 6,
  }).format(value);
}

function graphX(q: number): number {
  return GRAPH_LEFT +
    ((Math.log10(q) - 1) / 2) * (GRAPH_RIGHT - GRAPH_LEFT);
}

function graphY(angleRadians: number): number {
  return GRAPH_TOP +
    ((Math.log10(0.2) - Math.log10(angleRadians)) / 2) *
      (GRAPH_BOTTOM - GRAPH_TOP);
}

export default function WeakFieldLensingExperiment() {
  const [massInput, setMassInput] = useState(String(DEFAULT_MASS));
  const [qInput, setQInput] = useState(String(DEFAULT_Q));

  const mass = Number(massInput);
  const q = Number(qInput);
  const isValidMass =
    massInput.trim() !== "" &&
    Number.isFinite(mass) &&
    mass >= 10 ** MIN_LOG10_MASS &&
    mass <= 10 ** MAX_LOG10_MASS;
  const isValidQ =
    qInput.trim() !== "" &&
    Number.isFinite(q) &&
    q >= MIN_Q &&
    q <= MAX_Q;

  const result = useMemo(() => {
    if (!isValidMass || !isValidQ) {
      return null;
    }

    try {
      const gravitationalParameter =
        nominalSolarMassesToGravitationalParameter(mass);
      const schwarzschild =
        calculateSchwarzschildProperties(gravitationalParameter);
      const impactParameterMeters =
        q * schwarzschild.schwarzschildRadiusMeters;

      return calculateSchwarzschildWeakFieldDeflection(
        gravitationalParameter,
        impactParameterMeters,
      );
    } catch {
      return null;
    }
  }, [isValidMass, isValidQ, mass, q]);

  const graph = useMemo(() => {
    if (!isValidMass) {
      return [];
    }

    try {
      const gravitationalParameter =
        nominalSolarMassesToGravitationalParameter(mass);
      const schwarzschild =
        calculateSchwarzschildProperties(gravitationalParameter);
      const samples = [];

      for (let index = 0; index <= 40; index += 1) {
        const sampleQ = 10 ** (1 + (2 * index) / 40);
        const sample = calculateSchwarzschildWeakFieldDeflection(
          gravitationalParameter,
          sampleQ * schwarzschild.schwarzschildRadiusMeters,
        );
        samples.push({
          q: sampleQ,
          angle: sample.deflectionAngleRadians,
        });
      }

      return samples;
    } catch {
      return [];
    }
  }, [isValidMass, mass]);

  const referenceRows = useMemo(() => {
    if (!isValidMass) {
      return [];
    }

    try {
      const gravitationalParameter =
        nominalSolarMassesToGravitationalParameter(mass);
      const schwarzschild =
        calculateSchwarzschildProperties(gravitationalParameter);

      return [10, 100, 1_000].map((sampleQ) => {
        const sample = calculateSchwarzschildWeakFieldDeflection(
          gravitationalParameter,
          sampleQ * schwarzschild.schwarzschildRadiusMeters,
        );
        return {
          q: sampleQ,
          angle: sample.deflectionAngleRadians,
        };
      });
    } catch {
      return [];
    }
  }, [isValidMass, mass]);

  const graphPath = graph
    .map((point) => graphX(point.q) + "," + graphY(point.angle))
    .join(" ");
  const markerX = result ? graphX(result.impactParameterInSchwarzschildRadii) : 0;
  const markerY = result ? graphY(result.deflectionAngleRadians) : 0;
  const isWithinConservativeRange =
    result !== null &&
    result.impactParameterInSchwarzschildRadii >= CONSERVATIVE_Q;
  const sliderExponent = isValidMass
    ? Math.log10(mass)
    : Math.log10(DEFAULT_MASS);
  const qSliderExponent = isValidQ ? Math.log10(q) : Math.log10(DEFAULT_Q);

  function updateMassFromSlider(value: string) {
    const nextMass = 10 ** Number(value);
    setMassInput(Number(nextMass.toPrecision(6)).toString());
  }

  function updateQFromSlider(value: string) {
    setQInput((10 ** Number(value)).toPrecision(6));
  }

  return (
    <section
      className="lensing-section"
      id="weak-field-lensing-experiment"
      aria-labelledby="weak-lensing-title"
    >
      <div className="lensing-heading">
        <p className="eyebrow">INTERACTIVE PHYSICS LABORATORY / 03</p>
        <h2 id="weak-lensing-title">Weak-Field Gravitational Lensing</h2>
        <p>
          Estimate how a point mass deflects an incoming light ray when the
          gravitational field is weak and the deflection is small.
        </p>
      </div>

      <div className="lensing-panel">
        <div className="lensing-controls">
          <div className="lensing-controls-heading">
            <span className="control-kicker">EXPERIMENT PARAMETERS</span>
            <span className="model-tag">LEADING ORDER</span>
          </div>

          <div className="lensing-field">
            <label htmlFor="weak-lensing-mass">
              Mass in nominal solar units
            </label>
            <div className="lensing-number-wrap">
              <input
                id="weak-lensing-mass"
                type="number"
                min={10 ** MIN_LOG10_MASS}
                max={10 ** MAX_LOG10_MASS}
                step="any"
                inputMode="decimal"
                value={massInput}
                onChange={(event) => setMassInput(event.target.value)}
                aria-invalid={!isValidMass}
                aria-describedby="weak-lensing-mass-help weak-lensing-mass-error"
              />
              <span>M☉ N</span>
            </div>
            <p className="lensing-field-help" id="weak-lensing-mass-help">
              Uses the project's IAU nominal solar mass parameter.
            </p>
            <p
              className={
                isValidMass
                  ? "lensing-field-error"
                  : "lensing-field-error is-visible"
              }
              id="weak-lensing-mass-error"
              role="alert"
            >
              {isValidMass
                ? " "
                : "Enter a finite mass from 0.1 to 1,000,000,000 nominal solar masses."}
            </p>
            <label className="lensing-range-label" htmlFor="weak-lensing-mass-range">
              Adjust lens mass
            </label>
            <input
              id="weak-lensing-mass-range"
              className="lensing-range"
              type="range"
              min={MIN_LOG10_MASS}
              max={MAX_LOG10_MASS}
              step="0.01"
              value={sliderExponent}
              onChange={(event) => updateMassFromSlider(event.target.value)}
              aria-label="Lensing mass on a logarithmic scale"
              aria-valuetext={
                isValidMass
                  ? mass + " nominal solar masses"
                  : "Invalid mass"
              }
            />
          </div>

          <div className="lensing-field">
            <label htmlFor="weak-lensing-q">
              Impact parameter in Schwarzschild radii
            </label>
            <div className="lensing-number-wrap">
              <input
                id="weak-lensing-q"
                type="number"
                min={MIN_Q}
                max={MAX_Q}
                step="any"
                inputMode="decimal"
                value={qInput}
                onChange={(event) => setQInput(event.target.value)}
                aria-invalid={!isValidQ}
                aria-describedby="weak-lensing-q-help weak-lensing-q-error"
              />
              <span>b / rs</span>
            </div>
            <p className="lensing-field-help" id="weak-lensing-q-help">
              q = b / rs. Larger q means a more distant, weaker encounter.
            </p>
            <p
              className={
                isValidQ
                  ? "lensing-field-error"
                  : "lensing-field-error is-visible"
              }
              id="weak-lensing-q-error"
              role="alert"
            >
              {isValidQ ? " " : "Enter a finite value from 10 to 1,000."}
            </p>
            <label className="lensing-range-label" htmlFor="weak-lensing-q-range">
              Move the ray farther from the lens
            </label>
            <input
              id="weak-lensing-q-range"
              className="lensing-range"
              type="range"
              min={1}
              max={3}
              step="0.01"
              value={qSliderExponent}
              onChange={(event) => updateQFromSlider(event.target.value)}
              aria-label="Impact parameter in Schwarzschild radii on a logarithmic scale"
              aria-valuetext={
                isValidQ ? q + " Schwarzschild radii" : "Invalid impact parameter"
              }
            />
            <div className="lensing-range-limits" aria-hidden="true">
              <span>10 rs</span>
              <span>100 rs · reference</span>
              <span>1,000 rs</span>
            </div>
          </div>

          <div className="lensing-assumption">
            <span className="assumption-indicator" />
            <p>
              <strong>Model assumptions</strong>
              Isolated point mass, weak gravitational field, nearly straight
              incoming ray, and small deflection. No spin, plasma, or external
              matter.
            </p>
          </div>
        </div>

        <div className="lensing-results">
          <div className="lensing-results-topline">
            <span>COMPUTED APPROXIMATION</span>
            <span className="live-indicator"><span /> LIVE</span>
          </div>

          <div
            className={
              "lensing-validity " +
              (result
                ? isWithinConservativeRange
                  ? "lensing-validity--reference"
                  : "lensing-validity--caution"
                : "lensing-validity--invalid")
            }
            role="status"
            aria-label="Approximation validity guidance"
          >
            <strong>
              {!result
                ? "Awaiting valid inputs"
                : isWithinConservativeRange
                  ? "Within conservative reference range"
                  : "Outside conservative reference range"}
            </strong>
            <p>
              {!result
                ? "Enter valid parameters to calculate the leading-order estimate."
                : isWithinConservativeRange
                  ? "q ≥ 100 is the conservative guide used by this demonstration. It is not a formal error guarantee."
                  : "The leading-order value is shown for comparison only. Do not treat it as a reliable strong-field prediction."}
            </p>
          </div>

          <div className="lensing-metrics">
            <article className="lensing-metric">
              <span>01 / DEFLECTION</span>
              <h3>Deflection angle</h3>
              <output aria-label="Deflection angle in radians">
                {result ? formatAngle(result.deflectionAngleRadians) : "—"}
                <small>rad</small>
              </output>
              <p>α ≈ 2rs / b</p>
            </article>
            <article className="lensing-metric">
              <span>02 / ANGULAR UNIT</span>
              <h3>Deflection angle</h3>
              <output aria-label="Deflection angle in arcseconds">
                {result ? formatAngle(result.deflectionAngleArcseconds, 4) : "—"}
                <small>arcsec</small>
              </output>
              <p>1 rad = 206,264.806… arcsec</p>
            </article>
            <article className="lensing-metric">
              <span>03 / LENGTH SCALE</span>
              <h3>Schwarzschild radius</h3>
              <output aria-label="Schwarzschild radius in kilometres">
                {result
                  ? formatDistanceKilometres(result.schwarzschildRadiusMeters)
                  : "—"}
                <small>km</small>
              </output>
              <p>rs = 2GM / c²</p>
            </article>
            <article className="lensing-metric">
              <span>04 / ASYMPTOTIC OFFSET</span>
              <h3>Impact parameter</h3>
              <output aria-label="Impact parameter in kilometres">
                {result
                  ? formatDistanceKilometres(result.impactParameterMeters)
                  : "—"}
                <small>km</small>
              </output>
              <p>b = q × rs</p>
            </article>
          </div>

          <p className="lensing-graph-disclaimer">
            THE CURVE IS A PLOT OF THE APPROXIMATION, NOT A PHOTON PATH
          </p>
        </div>
      </div>

      <div className="lensing-graph-panel">
        <div className="lensing-graph-heading">
          <div>
            <span className="control-kicker">COMPUTED RELATIONSHIP</span>
            <h3>Deflection decreases with impact distance</h3>
          </div>
          <span className="model-tag">LOG–LOG SCALE</span>
        </div>
        <p className="lensing-graph-copy">
          The plotted points are recalculated by the Scientific Core for the
          selected lens mass. The horizontal axis is b / rs; the vertical axis
          is the leading-order angle in radians.
        </p>
        <svg
          className="lensing-graph"
          viewBox="0 0 720 270"
          role="img"
          aria-labelledby="lensing-graph-title"
          aria-describedby="lensing-graph-description"
        >
          <title id="lensing-graph-title">
            Weak-field deflection estimate versus impact parameter
          </title>
          <desc id="lensing-graph-description">
            Logarithmic plot from 10 to 1,000 Schwarzschild radii and 0.2 to
            0.002 radians. The selected parameter is marked on the curve.
            This is a graph of calculated values, not a photon trajectory.
          </desc>
          {[24, 121, 218].map((y) => (
            <line
              key={"y-" + y}
              x1="76"
              y1={y}
              x2="690"
              y2={y}
              className="lensing-graph-grid"
            />
          ))}
          {[76, 383, 690].map((x) => (
            <line
              key={"x-" + x}
              x1={x}
              y1="24"
              x2={x}
              y2="218"
              className="lensing-graph-grid"
            />
          ))}
          <line x1="76" y1="218" x2="690" y2="218" className="lensing-graph-axis" />
          <line x1="76" y1="24" x2="76" y2="218" className="lensing-graph-axis" />
          <polyline points={graphPath} className="lensing-graph-line" />
          {result ? (
            <circle
              cx={markerX}
              cy={markerY}
              r="6"
              className="lensing-graph-marker"
            />
          ) : null}
          <g className="lensing-graph-labels">
            <text x="76" y="238" textAnchor="middle">10</text>
            <text x="383" y="238" textAnchor="middle">100</text>
            <text x="690" y="238" textAnchor="middle">1,000</text>
            <text x="66" y="28" textAnchor="end">0.2</text>
            <text x="66" y="125" textAnchor="end">0.02</text>
            <text x="66" y="222" textAnchor="end">0.002</text>
            <text x="383" y="260" textAnchor="middle">Impact parameter b / rs</text>
            <text
              x="15"
              y="121"
              textAnchor="middle"
              transform="rotate(-90 15 121)"
            >
              Deflection angle α (rad)
            </text>
          </g>
        </svg>
        <div className="lensing-graph-legend">
          <span><i /> Leading-order calculation</span>
          <span><i className="lensing-legend-marker" /> Selected input</span>
        </div>
        <div className="lensing-data-summary">
          <p>
            <strong>Reference values</strong>
            These values follow α = 2 / q and are generated through the same
            Scientific Core function.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">b / rs</th>
                <th scope="col">Deflection (rad)</th>
                <th scope="col">Range note</th>
              </tr>
            </thead>
            <tbody>
              {referenceRows.map((point) => (
                <tr key={point.q}>
                  <td>{point.q.toLocaleString("en")}</td>
                  <td>{formatAngle(point.angle)}</td>
                  <td>
                    {point.q < CONSERVATIVE_Q
                      ? "Outside guide"
                      : point.q === CONSERVATIVE_Q
                        ? "Guide threshold"
                        : "Conservative guide"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lensing-notes">
        <article>
          <span className="control-kicker">WHY THE MASS CAN CANCEL</span>
          <h3>Same dimensionless distance, same angle</h3>
          <p>
            At fixed q = b / rs, both the Schwarzschild radius and the impact
            parameter scale with mass. Their ratio stays constant, so this
            leading-order estimate gives the same angle for every mass at the
            same q.
          </p>
        </article>
        <article>
          <span className="control-kicker">MODEL LIMIT</span>
          <h3>Not strong-field ray tracing</h3>
          <p>
            Near the photon sphere, the weak-field approximation is not
            suitable. Strong deflection, repeated winding, and photon paths
            require the Schwarzschild null-geodesic equations and numerical
            integration planned for Phase 3.
          </p>
        </article>
      </div>

      <p className="lensing-source-note">
        Leading-order point-mass deflection · α ≈ 4GM/(bc²) = 2rs/b ·
        equations, assumptions, guardrail, and references are documented in
        the scientific specification.
      </p>
    </section>
  );
}
