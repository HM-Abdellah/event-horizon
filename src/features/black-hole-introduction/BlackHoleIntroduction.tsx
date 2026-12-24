import "./BlackHoleIntroduction.css";

const observationMethods = [
  {
    number: "01",
    title: "Stellar orbits",
    label: "MOTION",
    description:
      "Astronomers track stars moving around an unseen, compact object. Their orbital paths and speeds reveal the mass of the object doing the pulling.",
  },
  {
    number: "02",
    title: "Hot surrounding matter",
    label: "ELECTROMAGNETIC LIGHT",
    description:
      "Gas outside the event horizon can heat up as it moves through an accretion flow and emit radio waves, visible light, and X-rays. The light comes from the surrounding matter.",
  },
  {
    number: "03",
    title: "Gravitational lensing",
    label: "BENT LIGHT",
    description:
      "A black hole's gravity changes the paths of light from more distant objects. This distortion can help astronomers search for compact objects that are otherwise dark.",
  },
  {
    number: "04",
    title: "Gravitational waves",
    label: "SPACETIME SIGNAL",
    description:
      "When compact objects such as black holes orbit and merge, the changing gravitational field produces waves in spacetime. Detectors can measure the passing signal.",
  },
] as const;

export default function BlackHoleIntroduction() {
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
          {observationMethods.map((method) => (
            <article className="primer-evidence-card" key={method.number}>
              <div className="primer-card-topline">
                <span>{method.number}</span>
                <span>{method.label}</span>
              </div>
              <h4>{method.title}</h4>
              <p>{method.description}</p>
            </article>
          ))}
        </div>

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
