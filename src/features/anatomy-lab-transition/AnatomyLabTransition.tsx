import "./AnatomyLabTransition.css";

const experimentPaths = [
  {
    number: "01",
    category: "CHARACTERISTIC RADII",
    title: "Set the black-hole scale",
    concept: "From the event horizon, photon sphere, and ISCO.",
    action: "Change the mass and compare the characteristic radii.",
    equation: "rₛ = 2GM / c²",
    href: "#schwarzschild-explorer",
    link: "Open Schwarzschild Explorer",
  },
  {
    number: "02",
    category: "UNSTABLE LIGHT ORBITS",
    title: "Challenge the photon sphere",
    concept: "At 1.5 Schwarzschild radii in the ideal non-rotating model.",
    action: "Explore the critical boundary between capture and scattering.",
    equation: "rₚₕ = 1.5 rₛ",
    href: "#photon-sphere-experiment",
    link: "Open Photon Sphere Experiment",
  },
  {
    number: "03",
    category: "BENT LIGHT",
    title: "Measure light deflection",
    concept: "Gravity changes the paths followed by light.",
    action: "Vary the impact parameter and inspect the weak-field estimate.",
    equation: "α ≈ 4GM / (bc²)",
    href: "#weak-field-lensing-experiment",
    link: "Open Lensing Experiment",
  },
  {
    number: "04",
    category: "COMPUTED LIGHT PATHS",
    title: "Watch spacetime bend light",
    concept: "Move from a radial diagram to a navigable 3D view.",
    action: "Inspect the Schwarzschild ray-tracing visualization.",
    equation: "Schwarzschild null geodesics",
    href: "#black-hole-simulation",
    link: "Enter 3D Simulation",
  },
] as const;

export default function AnatomyLabTransition() {
  return (
    <section
      className="anatomy-lab-transition"
      aria-labelledby="anatomy-lab-transition-title"
      aria-label="From black-hole anatomy to laboratory experiments"
    >
      <div className="transition-heading">
        <div>
          <p className="eyebrow">FIELD NOTES / NEXT: THE LABORATORY</p>
          <h2 id="anatomy-lab-transition-title">You know the structure. Now test the physics.</h2>
          <p>
            The anatomy above introduced characteristic regions of an ideal
            Schwarzschild black hole. Each experiment below turns one of those
            ideas into something you can change, calculate, or inspect.
          </p>
        </div>
        <span className="transition-index" aria-hidden="true">04 EXPERIMENT PATHS</span>
      </div>

      <div className="experiment-path-grid">
        {experimentPaths.map((path) => (
          <article className="experiment-path-card" key={path.number}>
            <div className="experiment-path-topline">
              <span>{path.number} / PATH</span>
              <span>{path.category}</span>
            </div>
            <h3>{path.title}</h3>
            <p className="experiment-path-concept">{path.concept}</p>
            <p className="experiment-path-action">{path.action}</p>
            <span className="experiment-path-equation">{path.equation}</span>
            <a href={path.href}>
              {path.link}<span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <div className="transition-footnote">
        <span className="transition-footnote-mark" aria-hidden="true">i</span>
        <p>
          These are separate models with different assumptions. In particular,
          the weak-field lensing experiment is an approximation; it should not
          be used as a strong-field description near the photon sphere.
        </p>
      </div>
    </section>
  );
}
