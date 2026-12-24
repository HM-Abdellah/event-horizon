const anatomyLayers = [
  {
    number: "01",
    title: "Event horizon",
    category: "CAUSAL BOUNDARY",
    equation: "rₛ = 2GM / c²",
    description:
      "The boundary beyond which no future-directed signal can reach a distant outside observer. It is not a solid surface or a shell made of matter.",
  },
  {
    number: "02",
    title: "Photon sphere",
    category: "UNSTABLE LIGHT ORBITS",
    equation: "rₚₕ = 3GM / c² = 1.5 rₛ",
    description:
      "In the ideal Schwarzschild geometry, light can follow circular paths at this radius. These circular photon orbits are unstable: a small disturbance can send a photon inward or outward.",
  },
  {
    number: "03",
    title: "Innermost stable circular orbit",
    category: "ISCO · MASSIVE TEST PARTICLES",
    equation: "rISCO = 6GM / c² = 3 rₛ",
    description:
      "For a Schwarzschild black hole, this is the innermost radius at which a massive test particle can maintain a stable circular orbit. It is not the event horizon and not a physical wall.",
  },
  {
    number: "04",
    title: "Classical singularity",
    category: "LIMIT OF CLASSICAL GENERAL RELATIVITY",
    equation: "r = 0",
    description:
      "The ideal classical Schwarzschild solution has a curvature singularity at its center. This marks a breakdown of the classical description; it does not tell us what a complete quantum-gravity description looks like.",
  },
] as const;

export default function BlackHoleAnatomy() {
  return (
    <section
      className="anatomy-section"
      id="anatomy"
      aria-labelledby="anatomy-title"
    >
      <div className="anatomy-heading">
        <p className="eyebrow">SCHWARZSCHILD MODEL / STRUCTURE</p>
        <h2 id="anatomy-title">A black hole is not a solid object.</h2>
        <p>
          The word “surface” can be misleading. A black hole is described by
          spacetime geometry, boundaries, and characteristic orbits. Start
          with the ideal non-rotating, uncharged case.
        </p>
      </div>

      <div className="anatomy-layout">
        <figure className="anatomy-diagram">
          <div className="anatomy-diagram-topline">
            <span>RADIAL STRUCTURE</span>
            <span>IDEAL SCHWARZSCHILD</span>
          </div>
          <svg
            className="anatomy-svg"
            viewBox="0 0 560 360"
            role="img"
            aria-labelledby="anatomy-diagram-title anatomy-diagram-description"
          >
            <title id="anatomy-diagram-title">
              Characteristic radii around a Schwarzschild black hole
            </title>
            <desc id="anatomy-diagram-description">
              A radial schematic with the event horizon at radius r s, the
              photon sphere at one and a half r s, and the innermost stable
              circular orbit at three r s. The center marks the classical
              singularity. The circles show radial ratios, not physical
              surfaces or a perspective rendering.
            </desc>

            <defs>
              <radialGradient id="anatomy-core-gradient">
                <stop offset="0%" stopColor="#000000" />
                <stop offset="75%" stopColor="#000000" />
                <stop offset="100%" stopColor="#42d6e8" stopOpacity=".18" />
              </radialGradient>
            </defs>

            <g className="anatomy-rings">
              <circle cx="170" cy="178" r="126" className="anatomy-isco-ring" />
              <circle cx="170" cy="178" r="63" className="anatomy-photon-ring" />
              <circle cx="170" cy="178" r="42" className="anatomy-horizon-ring" />
              <circle cx="170" cy="178" r="10" className="anatomy-singularity" fill="url(#anatomy-core-gradient)" />
            </g>

            <path d="M44 178 H296 M170 52 V304" className="anatomy-axis" />
            <circle cx="170" cy="178" r="2.5" className="anatomy-center-point" />

            <path d="M170 52 L294 52 L326 78" className="anatomy-leader is-isco" />
            <text x="338" y="75" className="anatomy-svg-label">ISCO</text>
            <text x="338" y="91" className="anatomy-svg-note">3 rs</text>

            <path d="M233 178 L298 178 L326 151" className="anatomy-leader is-photon" />
            <text x="338" y="149" className="anatomy-svg-label">Photon sphere</text>
            <text x="338" y="165" className="anatomy-svg-note">1.5 rs</text>

            <path d="M212 178 L294 218 L326 218" className="anatomy-leader is-horizon" />
            <text x="338" y="216" className="anatomy-svg-label">Event horizon</text>
            <text x="338" y="232" className="anatomy-svg-note">1 rs</text>

            <path d="M170 188 L260 286 L326 286" className="anatomy-leader is-singularity" />
            <text x="338" y="284" className="anatomy-svg-label">r = 0</text>
            <text x="338" y="300" className="anatomy-svg-note">Classical singularity</text>
          </svg>
          <figcaption>
            The radii are drawn in the correct Schwarzschild ratio. The
            diagram is a coordinate-radius schematic, not a view from space
            and not a simulation.
          </figcaption>
        </figure>

        <div className="anatomy-details">
          {anatomyLayers.map((layer) => (
            <article className="anatomy-card" key={layer.number}>
              <div className="anatomy-card-topline">
                <span>{layer.number} / STRUCTURE</span>
                <span>{layer.category}</span>
              </div>
              <h3>{layer.title}</h3>
              <p className="anatomy-equation">{layer.equation}</p>
              <p className="anatomy-description">{layer.description}</p>
            </article>
          ))}
        </div>
      </div>

      <aside className="anatomy-accretion-note">
        <span className="accretion-note-mark" aria-hidden="true">↗</span>
        <div>
          <p className="control-kicker">OUTSIDE THE BLACK HOLE</p>
          <h3>The accretion disk is surrounding matter.</h3>
          <p>
            Gas and plasma can form a hot, bright disk while orbiting and
            gradually falling inward. The disk is not part of the black hole
            itself, and an isolated black hole does not need to have one.
            Much of the light in a black-hole system comes from this
            surrounding material.
          </p>
        </div>
      </aside>

      <div className="anatomy-footer">
        <span>MODEL SCOPE</span>
        <p>
          These radii describe the ideal Schwarzschild solution only. A
          rotating black hole requires the Kerr geometry and has a different
          orbital structure.
        </p>
        <a href="#laboratory">Explore the Schwarzschild model <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
