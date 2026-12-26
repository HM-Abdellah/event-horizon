import { useState } from "react";
import "./BlackHoleIntroduction.css";

const observationMethods = [
  {
    number: "01",
    title: "Stellar orbits",
    label: "MOTION",
    description:
      "Astronomers track stars moving around an unseen, compact object. Their orbital paths and speeds reveal the mass of the object doing the pulling.",
    measured:
      "Track a star’s position across the sky and, where available, its changing line-of-sight velocity over time.",
    reveals:
      "The orbital motion constrains the mass of the unseen object and how concentrated that mass must be.",
    limitation:
      "Orbital evidence measures gravity and mass. It does not provide a direct image of an event horizon.",
  },
  {
    number: "02",
    title: "Hot surrounding matter",
    label: "ELECTROMAGNETIC LIGHT",
    description:
      "Gas outside the event horizon can heat up as it moves through an accretion flow and emit radio waves, visible light, and X-rays. The light comes from the surrounding matter.",
    measured:
      "Observe radiation from hot gas and plasma outside the horizon across different parts of the electromagnetic spectrum.",
    reveals:
      "The emission and its changes over time help researchers study the conditions and motion of matter near a compact object.",
    limitation:
      "The observed light comes from matter outside the horizon, not from inside it. Hot gas alone does not prove that the central object is a black hole.",
  },
  {
    number: "03",
    title: "Gravitational lensing",
    label: "BENT LIGHT",
    description:
      "A black hole's gravity changes the paths of light from more distant objects. This distortion can help astronomers search for compact objects that are otherwise dark.",
    measured:
      "Look for changes in the apparent brightness or position of a background source as foreground gravity bends its light.",
    reveals:
      "The lensing pattern constrains the foreground mass and can reveal compact objects that emit little or no detectable light.",
    limitation:
      "Lensing measures the gravitational effect along the line of sight. By itself, it does not identify the foreground object as a black hole.",
  },
  {
    number: "04",
    title: "Gravitational waves",
    label: "SPACETIME SIGNAL",
    description:
      "When compact objects such as black holes orbit and merge, the changing gravitational field produces waves in spacetime. Detectors can measure the passing signal.",
    measured:
      "Detect a changing spacetime signal from a compact binary as the objects orbit, approach, and merge.",
    reveals:
      "Researchers compare the measured waveform with predictions from relativity-based models to infer properties of the merging objects.",
    limitation:
      "The result depends on signal quality and the models used for comparison. A detector records a wave, not a direct image of the objects.",
  },
] as const;

export default function BlackHoleIntroduction() {
  const [selectedMethodIndex, setSelectedMethodIndex] = useState(0);
  const selectedMethod = observationMethods[selectedMethodIndex] ?? observationMethods[0];

  return (
    <section
      className="primer-section"
      id="introduction"
      aria-labelledby="primer-title"
    >
      <div className="primer-heading">
        <div>
          <p className="eyebrow">FIELD GUIDE / THE ESSENTIALS</p>
          <h2 id="primer-title">A black hole is a region of spacetime.</h2>
        </div>
        <p>
          Before exploring equations or images, start with the physical idea:
          what defines a black hole, what astronomers can measure, and what
          scientists are still investigating.
        </p>
      </div>

      <div className="primer-definition-grid">
        <article className="primer-definition">
          <p className="primer-kicker">01 / THE IDEA</p>
          <h3>Not a hole you could fall through in space.</h3>
          <p>
            In general relativity, a black hole is a region of spacetime
            bounded by an <strong>event horizon</strong>. Once a signal crosses
            that boundary inward, it cannot reach distant observers outside.
            The defining feature is this causal boundary—not a hard shell or a
            surface made of matter.
          </p>
          <p className="primer-definition-secondary">
            A black hole is not a cosmic vacuum cleaner. Far from it, gravity
            does not act like a special suction force: an object's motion still
            depends on mass, distance, and its path through space.
          </p>
        </article>

        <aside className="primer-boundary" aria-label="The key idea">
          <span className="primer-boundary-index">THE DEFINING BOUNDARY</span>
          <div className="primer-boundary-visual" aria-hidden="true">
            <span className="primer-boundary-orbit primer-boundary-orbit-outer" />
            <span className="primer-boundary-orbit primer-boundary-orbit-inner" />
            <span className="primer-boundary-core" />
          </div>
          <strong>EVENT HORIZON</strong>
          <p>
            The boundary beyond which no future-directed signal can escape to
            distant outside observers.
          </p>
          <span className="primer-boundary-footnote">
            CAUSAL BOUNDARY · NOT A MATERIAL SURFACE
          </span>
        </aside>
      </div>

      <div className="primer-observations">
        <div className="primer-subheading">
          <p className="primer-kicker">02 / THE EVIDENCE</p>
          <h3>We detect the effects—not light from inside.</h3>
          <p>
            Black holes do not provide a view of their interiors. Astronomers
            build evidence by measuring how gravity affects nearby matter,
            background light, and spacetime itself.
          </p>
        </div>

        <div className="primer-evidence-grid">
          {observationMethods.map((method, index) => (
            <article
              className={`primer-evidence-card${selectedMethodIndex === index ? " is-active" : ""}`}
              key={method.number}
            >
              <div className="primer-card-topline">
                <span>{method.number}</span>
                <span>{method.label}</span>
              </div>
              <h4>{method.title}</h4>
              <p>{method.description}</p>
              <button
                className="primer-evidence-select"
                type="button"
                aria-pressed={selectedMethodIndex === index}
                aria-controls="primer-evidence-analysis"
                aria-label={`Inspect ${method.title} evidence`}
                onClick={() => setSelectedMethodIndex(index)}
              >
                <span>{selectedMethodIndex === index ? "SELECTED CHANNEL" : "INSPECT THIS EVIDENCE"}</span>
                <span aria-hidden="true">{selectedMethodIndex === index ? "✓" : "↗"}</span>
              </button>
            </article>
          ))}
        </div>

        <section
          className="primer-evidence-analysis"
          id="primer-evidence-analysis"
          aria-label="Selected evidence analysis"
          aria-live="polite"
        >
          <div className="primer-analysis-heading">
            <span className="primer-analysis-index">
              SELECTED CHANNEL / {selectedMethod.number}
            </span>
            <strong>{selectedMethod.title}</strong>
            <span className="primer-analysis-caption">FROM SIGNAL TO SCIENTIFIC INFERENCE</span>
          </div>

          <div className="primer-analysis-details">
            <article>
              <span>01 / WHAT IS MEASURED</span>
              <p>{selectedMethod.measured}</p>
            </article>
            <article>
              <span>02 / WHAT IT REVEALS</span>
              <p>{selectedMethod.reveals}</p>
            </article>
            <article>
              <span>03 / INTERPRETATION LIMIT</span>
              <p>{selectedMethod.limitation}</p>
            </article>
          </div>
        </section>

        <aside className="primer-imaging-note">
          <span className="primer-note-mark" aria-hidden="true">↗</span>
          <p>
            <strong>What does a black-hole image show?</strong> Images made
            with the Event Horizon Telescope reveal radio emission from hot
            plasma around a black hole and a central shadow region. They are
            not photographs of the interior or of light escaping from inside
            the event horizon.
          </p>
        </aside>
      </div>

      <div className="primer-formation">
        <div className="primer-subheading primer-formation-heading">
          <p className="primer-kicker">03 / ORIGINS AND GROWTH</p>
          <h3>There is more than one story.</h3>
          <p>
            Some formation pathways are well established in broad outline;
            the earliest origins of the most massive black holes remain an
            active research question.
          </p>
        </div>

        <div className="primer-formation-grid">
          <article className="primer-formation-card">
            <span className="primer-formation-index">A / STELLAR ORIGIN</span>
            <h4>Stellar-mass black holes</h4>
            <p>
              Some massive stars leave behind black holes when their cores
              collapse at the end of stellar evolution. The outcome depends
              on the star's properties and evolution; not every massive star
              becomes a black hole.
            </p>
          </article>
          <article className="primer-formation-card">
            <span className="primer-formation-index">B / GALACTIC SCALE</span>
            <h4>Supermassive black holes</h4>
            <p>
              These objects can contain millions or billions of solar masses.
              Scientists are still investigating how their first seeds
              formed. Accreting matter and merging with other black holes can
              help them grow.
            </p>
          </article>
        </div>
      </div>

      <div className="primer-next-step">
        <div>
          <p className="primer-kicker">04 / CONTINUE THE JOURNEY</p>
          <h3>Now examine the structure.</h3>
          <p>
            Identify the event horizon, photon sphere, and stable-orbit limit
            in the ideal Schwarzschild model.
          </p>
        </div>
        <a className="button button-primary" href="#anatomy">
          Explore black hole anatomy <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
