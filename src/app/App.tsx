import BlackHoleHero from "../features/black-hole-hero/BlackHoleHero";
import ObservatoryBridge from "../features/observatory-bridge/ObservatoryBridge";
import BlackHoleExploration from "../features/black-hole-exploration/BlackHoleExploration";
import BlackHoleAnatomy from "../features/black-hole-anatomy/BlackHoleAnatomy";
import AnatomyLabTransition from "../features/anatomy-lab-transition/AnatomyLabTransition";
import BlackHoleIntroduction from "../features/black-hole-introduction/BlackHoleIntroduction";
import SchwarzschildExplorer from "../features/experiments/schwarzschild/SchwarzschildExplorer";
import PhotonSphereExperiment from "../features/experiments/photon-sphere/PhotonSphereExperiment";
import WeakFieldLensingExperiment from "../features/experiments/weak-field-lensing/WeakFieldLensingExperiment";

const navigation = [
  { label: "Explore", href: "#overview" },
  { label: "Learn", href: "#introduction" },
  { label: "Anatomy", href: "#anatomy" },
  { label: "Laboratory", href: "#laboratory" },
];

const capabilities = [
  {
    index: "01",
    title: "Explore the physics",
    description:
      "Build an intuitive picture of black holes, their structure, and the spacetime around them.",
    status: "FOUNDATIONS",
  },
  {
    index: "02",
    title: "Run interactive experiments",
    description:
      "Change physical parameters and inspect results produced by documented mathematical models.",
    status: "LIVE EXPERIMENTS",
  },
  {
    index: "03",
    title: "Inspect the mathematics",
    description:
      "Follow equations, units, assumptions, and numerical limitations behind every result.",
    status: "CORE PRINCIPLE",
  },
];

const experiments = [
  {
    number: "01",
    title: "Schwarzschild Explorer",
    detail: "Mass, characteristic radii, and Hawking temperature.",
    href: "#schwarzschild-explorer",
    type: "PARAMETER EXPLORER",
  },
  {
    number: "02",
    title: "Ray-Tracing Simulation",
    detail: "A navigable 3D view with Schwarzschild light bending.",
    href: "#black-hole-simulation",
    type: "3D VISUALIZATION",
  },
  {
    number: "03",
    title: "Photon Sphere",
    detail: "Investigate capture, the critical limit, and scattering.",
    href: "#photon-sphere-experiment",
    type: "ANALYTIC MODEL",
  },
  {
    number: "04",
    title: "Weak-Field Lensing",
    detail: "Calculate deflection in the weak-field regime.",
    href: "#weak-field-lensing-experiment",
    type: "APPROXIMATION",
  },
];

export default function App() {
  return (
    <main>
      <a className="skip-link" href="#overview">Skip to main content</a>
      <header className="site-header">
        <a className="brand" href="#overview" aria-label="Event Horizon home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">
            EVENT <strong>HORIZON</strong>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-link" href="#laboratory">
          ENTER LAB <span aria-hidden="true">↗</span>
        </a>
      </header>

      <BlackHoleHero />
      <ObservatoryBridge />

      <section className="intro-section" id="explore">
        <div className="section-heading">
          <p className="eyebrow">A NEW WAY TO INVESTIGATE</p>
          <h2>Curiosity, meet computation.</h2>
          <p>
            A scientific playground where the ideas behind black-hole physics
            become something you can examine, question, and explore.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.index}>
              <div className="card-topline">
                <span>{item.index}</span>
                <span className="card-status">{item.status}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <BlackHoleIntroduction />
      <BlackHoleAnatomy />
      <AnatomyLabTransition />

      <section
        className="laboratory-section"
        id="laboratory"
        aria-labelledby="laboratory-title"
      >
        <div className="laboratory-intro">
          <p className="eyebrow">PHASE 02 / INTERACTIVE PHYSICS LABORATORY</p>
          <h2 id="laboratory-title">From observation to experiment.</h2>
          <p>
            Explore separate, scientifically scoped models. Change their
            parameters, inspect computed outputs, and compare what each model
            can — and cannot — explain.
          </p>

          <nav className="laboratory-directory" aria-label="Laboratory experiments">
            {experiments.map((experiment) => (
              <a
                className="laboratory-card"
                href={experiment.href}
                key={experiment.number}
              >
                <span className="laboratory-card-topline">
                  <span>{experiment.number}</span>
                  <span>{experiment.type}</span>
                </span>
                <strong>{experiment.title}</strong>
                <span className="laboratory-card-detail">{experiment.detail}</span>
                <span className="laboratory-card-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>

        <SchwarzschildExplorer />
        <BlackHoleExploration />
        <PhotonSphereExperiment />
        <WeakFieldLensingExperiment />
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#overview">EVENT HORIZON</a>
        <span>BUILT FOR SCIENTIFIC CURIOSITY.</span>
        <span>AN OPEN WEB EXPERIENCE · 2026</span>
      </footer>
    </main>
  );
}
