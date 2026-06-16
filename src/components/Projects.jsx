import './Projects.css'

const COMING_SOON = [
  {
    title: 'Projet React',
    desc: 'Dashboard de gestion en cours de développement. Disponible prochainement.',
    tag: 'React',
  },
  {
    title: 'Projet Vue',
    desc: 'Application Vue en cours de développement. Disponible prochainement.',
    tag: 'Vue',
  },
]

function LockIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  )
}

export default function Projects() {
  return (
    <>
      <section id="projets" className="projects">
        <div className="projects-label">
          <span>—</span>
          PROJETS
        </div>
        <h2 className="projects-title">Ce que je construis.</h2>
        <p className="projects-subtitle">
          Une sélection de projets, du petit outil utile à l'application complète.
        </p>

        {/* Main card — Base64 Studio */}
        <div className="project-main-card">
          <div className="project-main-card__left">
            <div className="project-mockup">
              <div className="project-mockup__bar">
                <div className="project-mockup__dots">
                  <span className="project-mockup__dot project-mockup__dot--red" />
                  <span className="project-mockup__dot project-mockup__dot--orange" />
                  <span className="project-mockup__dot project-mockup__dot--green" />
                </div>
                <span className="project-mockup__url">base64-studio.app</span>
              </div>
              <div className="project-mockup__body">
                <div className="project-mockup__field">
                  <span className="project-mockup__label">TEXTE</span>
                  <div className="project-mockup__input">Bonjour Arthur</div>
                </div>
                <div className="project-mockup__btn">↓ Encoder en Base64</div>
                <div className="project-mockup__field">
                  <span className="project-mockup__label">BASE64</span>
                  <div className="project-mockup__input">QW9uam91ci...</div>
                </div>
              </div>
            </div>
          </div>

          <div className="project-main-card__right">
            <span className="project-badge project-badge--gold">PROJET PRINCIPAL</span>
            <h3 className="project-name">Base64 Studio</h3>
            <p className="project-desc">
              Les outils Base64 que je trouvais en ligne étaient souvent vieillissants et peu agréables à utiliser. Alors j'en ai fait un propre et rapide, sans tracking. Un petit projet perso, mais utile.
            </p>
            <div className="project-tags">
              <span className="project-tag">React</span>
              <span className="project-tag">TypeScript</span>
              <span className="project-tag">CSS</span>
            </div>
            <div className="project-actions">
              <a href="https://base64tool-eta.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-btn-demo">
                Démo live →
              </a>
              <a href="#" className="project-btn-github">GitHub</a>
            </div>
          </div>
        </div>

        {/* Coming soon cards */}
        <div className="projects-coming">
          {COMING_SOON.map((project) => (
            <div key={project.title} className="project-card-coming">
              <div className="project-card-coming__mockup">
                <div className="project-card-coming__placeholder">
                  <div className="ph-bar" />
                  <div className="ph-line" />
                  <div className="ph-line ph-line--short" />
                  <div className="ph-line" />
                  <div className="ph-line ph-line--short" />
                  <div className="ph-line" />
                </div>
                <div className="project-card-coming__overlay">
                  <LockIcon />
                  <span className="project-card-coming__soon">BIENTÔT DISPONIBLE</span>
                </div>
              </div>
              <div className="project-card-coming__body">
                <span className="project-badge project-badge--brown">EN COURS</span>
                <h3 className="project-name">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tags">
                  <span className="project-tag">{project.tag}</span>
                </div>
                <div className="project-actions">
                  <button disabled className="project-btn-demo">Démo live →</button>
                  <button disabled className="project-btn-github">GitHub</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="projects-separator" aria-hidden="true" />
    </>
  )
}
