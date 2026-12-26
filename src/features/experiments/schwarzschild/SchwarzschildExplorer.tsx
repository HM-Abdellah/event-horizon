import { useMemo, useState } from "react";
import {
  calculateSchwarzschildProperties,
  nominalSolarMassesToGravitationalParameter,
} from "../../../scientific-core";
import "./SchwarzschildExplorer.css";

const MIN_LOG10_MASS = -1;
const MAX_LOG10_MASS = 9;
const DEFAULT_MASS = 10;

function formatNumber(value: number, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits,
  }).format(value);
}

function formatTemperature(value: number): string {
  return new Intl.NumberFormat("en", {
    notation: "scientific",
    maximumSignificantDigits: 5,
  }).format(value);
}

export default function SchwarzschildExplorer() {
  const [massInput, setMassInput] = useState(String(DEFAULT_MASS));

  const parsedMass = Number(massInput);
  const isValidMass =
    massInput.trim() !== "" &&
    Number.isFinite(parsedMass) &&
    parsedMass >= 10 ** MIN_LOG10_MASS &&
    parsedMass <= 10 ** MAX_LOG10_MASS;

  const properties = useMemo(() => {
    if (!isValidMass) {
      return null;
    }

    const gravitationalParameter =
      nominalSolarMassesToGravitationalParameter(parsedMass);

    return calculateSchwarzschildProperties(gravitationalParameter);
  }, [isValidMass, parsedMass]);

  const sliderExponent = isValidMass
    ? Math.log10(parsedMass)
    : Math.log10(DEFAULT_MASS);

  function updateMassFromSlider(value: string) {
    const nextMass = 10 ** Number(value);
    setMassInput(Number(nextMass.toPrecision(6)).toString());
  }

  return (
    <section
      className="experiment-section"
      id="schwarzschild-explorer"
      aria-labelledby="schwarzschild-title"
    >
      <div className="experiment-heading">
        <p className="eyebrow">INTERACTIVE PHYSICS LABORATORY / 01</p>
        <h2 id="schwarzschild-title">Schwarzschild Explorer</h2>
        <p>
          Change the black-hole mass and inspect how its event horizon,
          photon sphere, and theoretical Hawking temperature respond.
        </p>
      </div>

      <div className="experiment-panel">
        <div className="experiment-controls">
          <div className="control-heading">
            <div>
              <span className="control-kicker">MODEL PARAMETER</span>
              <h3>Black-hole mass</h3>
            </div>
            <span className="model-tag">SCHWARZSCHILD</span>
          </div>

          <label className="mass-input-label" htmlFor="black-hole-mass">
            Mass in nominal solar units
            <span className="unit-symbol">M<sub>☉</sub><sup>N</sup></span>
          </label>
          <div className="mass-input-wrap">
            <input
              id="black-hole-mass"
              type="number"
              min={10 ** MIN_LOG10_MASS}
              max={10 ** MAX_LOG10_MASS}
              step="any"
              inputMode="decimal"
              value={massInput}
              onChange={(event) => setMassInput(event.target.value)}
              aria-describedby="mass-help mass-error"
            />
            <span>M☉ N</span>
          </div>

          <div className="range-heading">
            <label htmlFor="black-hole-mass-range">Adjust mass</label>
            <output htmlFor="black-hole-mass-range">
              {isValidMass ? formatNumber(parsedMass, 4) + " M☉ N" : "—"}
            </output>
          </div>
          <input
            id="black-hole-mass-range"
            className="mass-range"
            type="range"
            min={MIN_LOG10_MASS}
            max={MAX_LOG10_MASS}
            step="0.01"
            value={sliderExponent}
            onChange={(event) => updateMassFromSlider(event.target.value)}
            aria-label="Black-hole mass on a logarithmic scale"
            aria-valuetext={
              isValidMass
                ? formatNumber(parsedMass, 4) + " nominal solar masses"
                : "Invalid mass"
            }
          />
          <div className="range-limits" aria-hidden="true">
            <span>0.1 M☉ N</span>
            <span>1 billion M☉ N</span>
          </div>
          <p className="control-help" id="mass-help">
            The slider is logarithmic so stellar-mass and supermassive examples
            can be explored on the same control.
          </p>
          <p
            className={isValidMass ? "mass-error" : "mass-error is-visible"}
            id="mass-error"
            role="status"
          >
            {isValidMass
              ? " "
              : "Enter a finite mass between 0.1 and 1,000,000,000 nominal solar masses."}
          </p>

          <div className="model-assumption">
            <span className="assumption-indicator" />
            <p>
              <strong>Idealized model</strong>
              Non-rotating, uncharged, and static. Real astrophysical
              environments are not represented here.
            </p>
          </div>
        </div>

        <div className="experiment-results">
          <div className="results-topline">
            <span>COMPUTED MODEL OUTPUT</span>
            <span className="live-indicator"><span /> LIVE</span>
          </div>

          <div className="result-grid" aria-live="polite">
            <article className="result-card">
              <span className="result-index">01 / EVENT HORIZON</span>
              <h3>Schwarzschild radius</h3>
              <output aria-label="Schwarzschild radius in kilometres">
                {properties
                  ? formatNumber(properties.schwarzschildRadiusMeters / 1_000)
                  : "—"}
                <small>km</small>
              </output>
              <p>r<sub>s</sub> = 2GM / c²</p>
            </article>

            <article className="result-card">
              <span className="result-index">02 / PHOTON ORBIT</span>
              <h3>Photon-sphere radius</h3>
              <output aria-label="Photon-sphere radius in kilometres">
                {properties
                  ? formatNumber(properties.photonSphereRadiusMeters / 1_000)
                  : "—"}
                <small>km</small>
              </output>
              <p>r<sub>ph</sub> = 3GM / c²</p>
            </article>

            <article className="result-card result-card-temperature">
              <span className="result-index">03 / SEMICLASSICAL RESULT</span>
              <h3>Hawking temperature</h3>
              <output aria-label="Hawking temperature in kelvin">
                {properties
                  ? formatTemperature(properties.hawkingTemperatureKelvin)
                  : "—"}
                <small>K</small>
              </output>
              <p>T<sub>H</sub> = ħc³ / (8πGMk<sub>B</sub>)</p>
            </article>
          </div>

          <div className="radius-diagram">
            <div className="diagram-copy">
              <span className="control-kicker">RADIAL RELATIONSHIP</span>
              <h3>Two important radii</h3>
              <p>
                The photon sphere lies at 1.5 times the Schwarzschild radius
                in this model.
              </p>
              <div className="diagram-legend">
                <span><i className="legend-photon" /> Photon sphere</span>
                <span><i className="legend-horizon" /> Event horizon</span>
              </div>
            </div>

            <svg
              className="radius-svg"
              viewBox="0 0 320 220"
              role="img"
              aria-labelledby="radius-diagram-title radius-diagram-description"
            >
              <title id="radius-diagram-title">Schwarzschild radius relationship</title>
              <desc id="radius-diagram-description">
                A schematic showing the photon-sphere radius as one and a
                half times the event-horizon radius. It does not depict
                curved spacetime or photon trajectories.
              </desc>
              <circle cx="160" cy="106" r="88" className="photon-orbit" />
              <circle cx="160" cy="106" r="58.6667" className="horizon-orbit" />
              <circle cx="160" cy="106" r="34" className="singularity-mark" />
              <path d="M160 12 V200 M66 106 H254" className="diagram-axis" />
              <circle cx="160" cy="106" r="3" className="diagram-center" />
              <path d="M160 18 L222 32" className="diagram-pointer photon-pointer" />
              <path d="M160 47 L206 57" className="diagram-pointer horizon-pointer" />
              <text x="226" y="31" className="svg-label photon-label">rph</text>
              <text x="210" y="58" className="svg-label horizon-label">rs</text>
            </svg>
          </div>
          <p className="diagram-disclaimer">
            SCHEMATIC RADIAL SCALE · NOT A SPACETIME OR RAY-TRACING SIMULATION
          </p>
        </div>
      </div>

      <div className="equation-notes">
        <article>
          <span className="control-kicker">MODEL DEFINITION</span>
          <h3>What is being calculated?</h3>
          <p>
            A Schwarzschild black hole is the idealized solution for a
            spherically symmetric, non-rotating, uncharged black hole in
            vacuum.
          </p>
        </article>
        <article>
          <span className="control-kicker">SCIENTIFIC NOTE</span>
          <h3>About Hawking temperature</h3>
          <p>
            The temperature shown is a semiclassical theoretical prediction
            for an ideal Schwarzschild black hole, defined for a distant
            observer. It should not be read as a direct measurement.
          </p>
        </article>
      </div>

      <p className="experiment-source-note">
        Constants and conventions: CODATA 2022 and IAU 2015 Resolution B3.
        See the scientific model documentation in the repository.
      </p>
      <a className="experiment-next-link" href="#photon-sphere-experiment">
        NEXT EXPERIMENT: PHOTON CAPTURE &amp; SCATTERING <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
