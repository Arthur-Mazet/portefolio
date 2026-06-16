import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-deco-topleft" aria-hidden="true">
        <div style={{ border: '1.5px solid var(--gold)', padding: '10px', display: 'inline-flex', opacity: 0.5 }}>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ fill: 'var(--gold)', width: '100%', height: '100%' }}>
            <path d="M8 0H16V8H24V16H16V24H8V16H0V8H8V0Z" />
          </svg>
        </div>
      </div>
      <svg
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '48px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '320px',
          height: '320px',
          fill: 'var(--brown)',
          opacity: 0.06,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <path d="M8 0H16V8H24V16H16V24H8V16H0V8H8V0Z" />
      </svg>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Disponible pour de nouveaux projets
        </div>

        <h1 className="hero-title">Arthur Mazet</h1>
        <p className="hero-subtitle">Développeur QA Automation & Front-end</p>
        <p className="hero-accroche">
          Je code des interfaces soignées et je m'assure qu'elles fonctionnent vraiment.
        </p>

        <div className="hero-buttons">
          <a href="#projets" className="hero-btn hero-btn-primary">Voir mes projets →</a>
          <a href="#contact" className="hero-btn hero-btn-secondary">Me contacter</a>
        </div>
      </div>
    </section>
  )
}
