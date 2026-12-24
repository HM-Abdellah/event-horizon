import BlackHoleAnatomy from "../features/black-hole-anatomy/BlackHoleAnatomy";
import BlackHoleIntroduction from "../features/black-hole-introduction/BlackHoleIntroduction";
import SchwarzschildExplorer from "../features/experiments/schwarzschild/SchwarzschildExplorer";
import PhotonSphereExperiment from "../features/experiments/photon-sphere/PhotonSphereExperiment";
import WeakFieldLensingExperiment from "../features/experiments/weak-field-lensing/WeakFieldLensingExperiment";

const navigation = [
  { label: "Overview", href: "#overview" },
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
    status: "IN DEVELOPMENT",
  },
  {
    index: "03",
    title: "Inspect the mathematics",
    description:
      "Follow equations, units, assumptions, and numerical limitations behind every result.",
    status: "CORE PRINCIPLE",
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
          ENTER THE LAB <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="overview">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> AN INTERACTIVE COMPUTATIONAL LABORATORY
          </p>
          <h1 aria-label="Beyond the event horizon">
            Beyond the
            <br />
            <span>event horizon.</span>
          </h1>
          <p className="hero-description">
            Explore the physics of black holes through interactive models,
            transparent mathematics, and scientific visualization.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#introduction">
              Start learning <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#laboratory">
              Explore the laboratory
            </a>
          </div>
          <div className="hero-meta">
            <span>THEORETICAL PHYSICS</span>
            <span className="meta-divider" />
            <span>COMPUTATIONAL EXPLORATION</span>
          </div>
        </div>

        <div className="cosmos-visual" role="img" aria-label="Conceptual artistic depiction of a black hole and its accretion disk; not a numerical simulation.">
          <div className="cosmos-grid" />
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <div className="accretion-disk" />
          <div className="black-hole">
            <div className="black-hole-core" />
          </div>
          <div className="visual-label label-top">
            <span>01 / OBJECT</span>
            <strong>BLACK HOLE</strong>
          </div>
          <div className="visual-label label-bottom">
            <span>VISUAL STUDY</span>
            <strong>SCHWARZSCHILD MODEL</strong>
          </div>
          <div className="visual-crosshair" />
        </div>
        <p className="visual-disclaimer">
          CONCEPTUAL ART DIRECTION · NOT A PHYSICAL SIMULATION
        </p>
      </section>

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

      <SchwarzschildExplorer />

      <PhotonSphereExperiment />

      <WeakFieldLensingExperiment />

      <footer className="site-footer">
        <a className="footer-brand" href="#overview">EVENT HORIZON</a>
        <span>BUILT FOR SCIENTIFIC CURIOSITY.</span>
        <span>AN OPEN WEB EXPERIENCE · 2026</span>
      </footer>
    </main>
  );
}
