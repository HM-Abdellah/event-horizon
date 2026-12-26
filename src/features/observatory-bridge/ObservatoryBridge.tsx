import "./ObservatoryBridge.css";

const journey = [
  {
    number: "01",
    label: "OBSERVE",
    title: "Begin with evidence",
    description: "Start from what telescopes have actually observed.",
    href: "#introduction",
    destination: "Explore the physics",
  },
  {
    number: "02",
    label: "UNDERSTAND",
    title: "Read the structure",
    description: "Build a physical picture of horizons, light, and spacetime.",
    href: "#anatomy",
    destination: "Explore black-hole anatomy",
  },
  {
    number: "03",
    label: "EXPERIMENT",
    title: "Test the models",
    description: "Change parameters and investigate computed predictions.",
    href: "#laboratory",
    destination: "Enter the laboratory",
  },
];

export default function ObservatoryBridge() {
  return (
    <section className="observatory-bridge" aria-label="Your journey through the observatory">
      <div className="observatory-bridge-heading">
        <span className="observatory-bridge-kicker">THE OBSERVATORY / YOUR JOURNEY</span>
        <span className="observatory-bridge-index">FIELD GUIDE · 001—003</span>
      </div>

      <div className="observatory-journey">
        {journey.map((step) => (
          <a className="observatory-step" href={step.href} key={step.number}>
            <span className="observatory-step-marker" aria-hidden="true">
              <span>{step.number}</span>
            </span>
            <span className="observatory-step-label">{step.label}</span>
            <strong>{step.title}</strong>
            <span className="observatory-step-description">{step.description}</span>
            <span className="observatory-step-link">
              {step.destination} <span aria-hidden="true">↗</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
