import "./BlackHoleHero.css";

const OBSERVATION_IMAGE =
  "https://cdn.eso.org/images/wallpaper4/eso1907a.jpg";
const OBSERVATION_PAGE = "https://www.eso.org/public/images/eso1907a/";

export default function BlackHoleHero() {
  return (
    <section
      className="black-hole-hero"
      id="overview"
      aria-labelledby="hero-title"
    >
      <div className="hero-atmosphere" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span aria-hidden="true" />
          EVENT HORIZON / BLACK-HOLE OBSERVATORY
        </p>
        <h1 id="hero-title">
          A window into{" "}
          <span>extreme gravity.</span>
        </h1>
        <p className="hero-description">
          Move from the first real images of black holes to interactive
          experiments that let you investigate the physics behind them.
        </p>
        <a className="hero-cta" href="#laboratory">
          Enter the laboratory <span aria-hidden="true">↓</span>
        </a>
      </div>

      <figure className="hero-observation">
        <div className="hero-observation-frame">
          <img
            src={OBSERVATION_IMAGE}
            alt="The Event Horizon Telescope observation of M87*: a dark central shadow surrounded by a bright, asymmetric ring of emission."
            width="1920"
            height="1200"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <figcaption>
          <span>OBSERVED M87* · 2019</span>
          <span>
            CREDIT:{" "}
            <a href={OBSERVATION_PAGE} target="_blank" rel="noreferrer">
              EVENT HORIZON TELESCOPE COLLABORATION
            </a>
          </span>
        </figcaption>
      </figure>

      <div className="hero-footline" aria-hidden="true">
        <span>REAL OBSERVATION · NOT A SIMULATION</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}
