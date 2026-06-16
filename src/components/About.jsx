import './About.css'

export default function About() {
  return (
    <>
      <section id="apropos" className="about">
        <div className="about-label">
          <span>—</span>
          À PROPOS
        </div>

        <div className="about-grid">
          <div className="about-left">
            <h2 className="about-title">
              Du bar au code. Même envie de bien faire.
            </h2>
            <p className="about-para">
              Après plusieurs années derrière le comptoir — en France et un an en Australie — j'ai décidé de me{' '}
              <strong>reconvertir dans le développement web</strong>. L'attention aux détails et l'envie de bien faire, je les avais déjà, j'ai juste changé de terrain.
            </p>
            <p className="about-para">
              Formé à l'École O'clock, j'ai fait un stage front-end puis j'ai découvert le{' '}
              <strong>QA Automation</strong> — et j'ai accroché. Chez{' '}
              <strong>Hubency</strong>, j'ai eu la chance de construire leur framework de tests E2E de zéro, avec Selenium WebDriver, TypeScript et Mocha. Une belle expérience qui m'a beaucoup appris.
            </p>
            <div className="about-signature">
              <p className="about-signature-name">Arthur Mazet</p>
              <p className="about-signature-role">Front-end · QA Automation · TypeScript</p>
            </div>
          </div>

          <div className="about-right">
            <div className="about-frame">
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{
                  width: '120px',
                  height: '120px',
                  fill: 'none',
                  stroke: 'var(--brown)',
                  strokeWidth: 0.5,
                  display: 'block',
                  margin: '0 auto',
                }}
              >
                <path d="M8 0H16V8H24V16H16V24H8V16H0V8H8V0Z" />
              </svg>
              <p className="about-monogram">— ARTHUR M. —</p>
            </div>
          </div>
        </div>
      </section>
      <div className="about-separator" aria-hidden="true" />
    </>
  )
}
