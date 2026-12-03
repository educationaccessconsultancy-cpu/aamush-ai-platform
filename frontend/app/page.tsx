const capabilities = [
  {
    number: "01",
    title: "Persistent Memory",
    description:
      "A structured foundation for retaining, organising and retrieving relevant information across conversations and projects.",
    status: "PLANNED",
  },
  {
    number: "02",
    title: "Analytical Intelligence",
    description:
      "Support for structured analysis, complex problem-solving, calculations and evidence-based reasoning.",
    status: "PLANNED",
  },
  {
    number: "03",
    title: "Research Intelligence",
    description:
      "A future research environment for knowledge organisation, document analysis and intellectual development.",
    status: "PLANNED",
  },
  {
    number: "04",
    title: "Multimodal Generation",
    description:
      "A planned foundation for image understanding, image generation and 3D asset development.",
    status: "PLANNED",
  },
];

const architecture = [
  "Next.js and TypeScript",
  "Python and FastAPI",
  "PostgreSQL database",
  "Redis supporting services",
  "Docker infrastructure",
];

export default function HomePage() {
  return (
    <main className="dashboard">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <div className="brand-name">AAMUSH AI</div>
            <div className="brand-caption">
              INTELLIGENCE PLATFORM
            </div>
          </div>
        </div>

        <div className="system-status">
          <span className="status-dot" />
          FOUNDATION DEVELOPMENT
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow">
          ARTIFICIAL INTELLIGENCE · KNOWLEDGE · INTELLIGENCE
        </div>

        <h1>
          A new architecture
          <br />
          for <span>intelligent thinking.</span>
        </h1>

        <p className="hero-description">
          AAMUSH AI is an integrated artificial intelligence
          platform being developed to support persistent
          memory, analytical continuity, research intelligence
          and multimodal generation.
        </p>

        <div className="hero-actions">
          <a href="#capabilities" className="primary-button">
            Explore capabilities
          </a>
          <a href="#architecture" className="secondary-button">
            View architecture
          </a>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="section-heading">
          <div>
            <div className="eyebrow">PLATFORM DEVELOPMENT</div>
            <h2>Core intelligence capabilities</h2>
          </div>
          <span className="section-count">04 MODULES</span>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <div className="card-topline">
                <span className="card-number">{item.number}</span>
                <span className="planned-label">{item.status}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section architecture" id="architecture">
        <div className="eyebrow">TECHNICAL FOUNDATION</div>
        <h2>Platform architecture</h2>
        <p className="section-description">
          The initial development architecture establishes
          the software and infrastructure foundations
          required for subsequent implementation.
        </p>

        <div className="architecture-list">
          {architecture.map((item, index) => (
            <div className="architecture-item" key={item}>
              <span className="architecture-index">
                0{index + 1}
              </span>
              <span>{item}</span>
              <span className="architecture-indicator">
                FOUNDATION
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="development-note">
        <div className="eyebrow">DEVELOPMENT ROADMAP</div>
        <h2>Building in structured phases</h2>
        <p>
          The platform will progress through foundation
          development, database architecture, persistent
          memory, AI model integration, analytical intelligence,
          multimodal capabilities and production deployment.
        </p>
      </section>

      <footer className="footer">
        <div className="footer-brand">AAMUSH AI</div>
        <p>
          Developing Organisation: AAMUSH TECHNOLOGY
        </p>
        <p>
          Developer: Dr. James K. Mushi, PhD
        </p>
        <div className="copyright">
          © 2026 AAMUSH AI. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
