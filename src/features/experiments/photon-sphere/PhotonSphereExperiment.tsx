import { useMemo, useState } from "react";
import {
  calculateSchwarzschildPhotonSphere,
  nominalSolarMassesToGravitationalParameter,
  type PhotonOutcome,
} from "../../../scientific-core";
import "./PhotonSphereExperiment.css";

const MIN_LOG10_MASS = -1;
const MAX_LOG10_MASS = 9;
const DEFAULT_MASS = 10;
const MIN_BETA = 0.1;
const MAX_BETA = 3;
const DEFAULT_BETA = 1;

const outcomeCopy: Record<
  PhotonOutcome,
  { title: string; description: string }
> = {
  capture: {
    title: "Photon captured",
    description:
      "Below the critical impact parameter, the angular-momentum barrier cannot turn the incoming photon back. In this ideal model, it is captured.",
  },
  critical: {
    title: "Critical trajectory",
    description:
      "At the exact threshold, the limiting ray asymptotically approaches the unstable circular photon orbit at the photon-sphere radius.",
  },
  scattering: {
    title: "Photon scattered",
    description:
      "Above the critical impact parameter, the incoming ray reaches an outer turning point and returns to the asymptotically flat region.",
  },
};

function formatDistanceKilometres(valueMeters: number): string {
  return new Intl.NumberFormat("en", {
    maximumSignificantDigits: 6,
  }).format(valueMeters / 1_000);
}

function formatMass(value: number): string {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: 4,
  }).format(value);
}

export default function PhotonSphereExperiment() {
  const [massInput, setMassInput] = useState(String(DEFAULT_MASS));
  const [betaInput, setBetaInput] = useState(String(DEFAULT_BETA));

  const parsedMass = Number(massInput);
  const beta = Number(betaInput);

  const isValidMass =
    massInput.trim() !== "" &&
    Number.isFinite(parsedMass) &&
    parsedMass >= 10 ** MIN_LOG10_MASS &&
    parsedMass <= 10 ** MAX_LOG10_MASS;

  const isValidBeta =
    betaInput.trim() !== "" &&
    Number.isFinite(beta) &&
    beta >= MIN_BETA &&
    beta <= MAX_BETA;

  const result = useMemo(() => {
    if (!isValidMass || !isValidBeta) {
      return null;
    }

    try {
      const gravitationalParameter =
        nominalSolarMassesToGravitationalParameter(parsedMass);

      return calculateSchwarzschildPhotonSphere(
        gravitationalParameter,
        beta,
      );
    } catch {
      return null;
    }
  }, [beta, isValidBeta, isValidMass, parsedMass]);

  const sliderExponent = isValidMass
    ? Math.log10(parsedMass)
    : Math.log10(DEFAULT_MASS);
  const betaSliderValue = isValidBeta ? beta : DEFAULT_BETA;
  const markerPosition =
    ((betaSliderValue - MIN_BETA) / (MAX_BETA - MIN_BETA)) * 100;
  const currentOutcome = result ? outcomeCopy[result.outcome] : null;

  function updateMassFromSlider(value: string) {
    const nextMass = 10 ** Number(value);
    setMassInput(Number(nextMass.toPrecision(6)).toString());
  }

  function updateBetaFromSlider(value: string) {
    setBetaInput(value);
  }

  return (
    <section
      className="photon-section"
      id="photon-sphere-experiment"
      aria-labelledby="photon-sphere-title"
    >
      <div className="photon-heading">
        <p className="eyebrow">INTERACTIVE PHYSICS LABORATORY / 02</p>
        <h2 id="photon-sphere-title">Photon Sphere Experiment</h2>
        <p>
          Explore the critical boundary between photon capture and scattering.
          Change the impact parameter and inspect the physical outcome.
        </p>
      </div>

      <div className="photon-panel">
        <div className="photon-controls">
          <div className="photon-controls-heading">
            <span className="control-kicker">EXPERIMENT PARAMETERS</span>
            <span className="model-tag">SCHWARZSCHILD</span>
          </div>

          <div className="photon-field">
            <label htmlFor="photon-black-hole-mass">
              Mass in nominal solar units
            </label>
            <div className="photon-number-wrap">
              <input
                id="photon-black-hole-mass"
                type="number"
                min={10 ** MIN_LOG10_MASS}
                max={10 ** MAX_LOG10_MASS}
                step="any"
                inputMode="decimal"
                value={massInput}
                onChange={(event) => setMassInput(event.target.value)}
                aria-invalid={!isValidMass}
                aria-describedby="photon-mass-help photon-mass-error"
              />
              <span>M☉ N</span>
            </div>
            <p className="photon-field-help" id="photon-mass-help">
              The mass sets the physical length scale of the experiment.
            </p>
            <p
              className={
                isValidMass
                  ? "photon-field-error"
                  : "photon-field-error is-visible"
              }
              id="photon-mass-error"
              role="alert"
            >
              {isValidMass
                ? " "
                : "Enter a finite mass from 0.1 to 1,000,000,000 nominal solar masses."}
            </p>
            <label className="photon-range-label" htmlFor="photon-mass-range">
              Adjust black-hole mass
            </label>
            <input
              id="photon-mass-range"
              className="photon-range"
              type="range"
              min={MIN_LOG10_MASS}
              max={MAX_LOG10_MASS}
              step="0.01"
              value={sliderExponent}
              onChange={(event) => updateMassFromSlider(event.target.value)}
              aria-label="Black-hole mass on a logarithmic scale"
              aria-valuetext={
                isValidMass
                  ? formatMass(parsedMass) + " nominal solar masses"
                  : "Invalid mass"
              }
            />
          </div>

          <div className="photon-field">
            <label htmlFor="photon-beta">
              Dimensionless impact parameter β
            </label>
            <div className="photon-number-wrap">
              <input
                id="photon-beta"
                type="number"
                min={MIN_BETA}
                max={MAX_BETA}
                step="any"
                inputMode="decimal"
                value={betaInput}
                onChange={(event) => setBetaInput(event.target.value)}
                aria-invalid={!isValidBeta}
                aria-describedby="photon-beta-help photon-beta-error"
              />
              <span>β</span>
            </div>
            <p className="photon-field-help" id="photon-beta-help">
              β = b / bcrit. The exact critical threshold is β = 1.
            </p>
            <p
              className={
                isValidBeta
                  ? "photon-field-error"
                  : "photon-field-error is-visible"
              }
              id="photon-beta-error"
              role="alert"
            >
              {isValidBeta
                ? " "
                : "Enter a finite β value from 0.1 to 3."}
            </p>
            <label className="photon-range-label" htmlFor="photon-beta-range">
              Move across the critical threshold
            </label>
            <input
              id="photon-beta-range"
              className="photon-range"
              type="range"
              min={MIN_BETA}
              max={MAX_BETA}
              step="0.01"
              value={betaSliderValue}
              onChange={(event) => updateBetaFromSlider(event.target.value)}
              aria-valuetext={
                isValidBeta
                  ? beta.toFixed(2) + " times the critical impact parameter"
                  : "Invalid dimensionless impact parameter"
              }
            />
            <div className="photon-range-limits" aria-hidden="true">
              <span>0.1</span>
              <span>1.0 · critical</span>
              <span>3.0</span>
            </div>
          </div>

          <div className="photon-assumption">
            <span className="assumption-indicator" />
            <p>
              <strong>Model assumptions</strong>
              Incoming light in an ideal, static, non-rotating, uncharged
              Schwarzschild spacetime. No plasma or surrounding matter.
            </p>
          </div>
        </div>

        <div className="photon-results">
          <div className="photon-results-topline">
            <span>COMPUTED MODEL OUTPUT</span>
            <span className="live-indicator"><span /> LIVE</span>
          </div>

          <div
            className={
              "photon-outcome photon-outcome--" +
              (result ? result.outcome : "invalid")
            }
            role="status"
            aria-label="Photon outcome"
          >
            <span className="control-kicker">TRAJECTORY REGIME</span>
            <h3>{currentOutcome ? currentOutcome.title : "Awaiting valid inputs"}</h3>
            <p>
              {currentOutcome
                ? currentOutcome.description
                : "Enter valid mass and impact-parameter values to calculate the result."}
            </p>
          </div>

          <div className="photon-metrics">
            <article className="photon-metric">
              <span>01 / ORBIT RADIUS</span>
              <h3>Photon-sphere radius</h3>
              <output aria-label="Photon-sphere radius in kilometres">
                {result
                  ? formatDistanceKilometres(
                      result.photonSphereRadiusMeters,
                    )
                  : "—"}
                <small>km</small>
              </output>
              <p>rph = 3GM / c²</p>
            </article>

            <article className="photon-metric">
              <span>02 / CAPTURE THRESHOLD</span>
              <h3>Critical impact parameter</h3>
              <output aria-label="Critical impact parameter in kilometres">
                {result
                  ? formatDistanceKilometres(
                      result.criticalImpactParameterMeters,
                    )
                  : "—"}
                <small>km</small>
              </output>
              <p>bcrit = 3√3 GM / c²</p>
            </article>

            <article className="photon-metric">
              <span>03 / SELECTED RAY</span>
              <h3>Impact parameter</h3>
              <output aria-label="Impact parameter in kilometres">
                {result
                  ? formatDistanceKilometres(result.impactParameterMeters)
                  : "—"}
                <small>km</small>
              </output>
              <p>b = β × bcrit</p>
            </article>

            <article className="photon-metric photon-metric-beta">
              <span>04 / DIMENSIONLESS CONTROL</span>
              <h3>Impact-parameter ratio</h3>
              <output aria-label="Dimensionless impact parameter beta">
                {result ? result.dimensionlessImpactParameter.toFixed(2) : "—"}
              </output>
              <p>β = b / bcrit</p>
            </article>
          </div>

          <div className="photon-threshold" aria-hidden="true">
            <div className="photon-threshold-labels">
              <span>CAPTURE</span>
              <span>CRITICAL</span>
              <span>SCATTERING</span>
            </div>
            <div className="photon-threshold-track">
              <span className="photon-threshold-critical" />
              <span
                className="photon-threshold-current"
                style={{ left: markerPosition + "%" }}
              />
            </div>
            <div className="photon-threshold-values">
              <span>β &lt; 1</span>
              <span>β = 1</span>
              <span>β &gt; 1</span>
            </div>
          </div>
          <p className="photon-visual-disclaimer">
            PARAMETER THRESHOLD ONLY · NO PHOTON TRAJECTORY IS INTEGRATED OR DRAWN
          </p>
        </div>
      </div>

      <div className="photon-notes">
        <article>
          <span className="control-kicker">THE CRITICAL ORBIT</span>
          <h3>Why does β = 1 matter?</h3>
          <p>
            The Schwarzschild photon sphere is an unstable circular null
            orbit. Its effective-potential maximum creates a boundary:
            incoming rays below the critical impact parameter are captured,
            while rays above it are scattered.
          </p>
        </article>
        <article>
          <span className="control-kicker">WHAT THIS EXPERIMENT DOES NOT SHOW</span>
          <h3>No ray tracing yet</h3>
          <p>
            The result classifies the physical regime analytically. It does
            not calculate a curved photon path. Numerical geodesic integration
            and trajectory visualization are reserved for Phase 3.
          </p>
        </article>
      </div>

      <p className="photon-source-note">
        Schwarzschild null-geodesic model · rph = 3GM/c² ·
        bcrit = 3√3 GM/c² · see the scientific specification and references
        in the project repository.
      </p>
    </section>
  );
}
