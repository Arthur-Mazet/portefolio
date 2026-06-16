import './Stack.css'

const STACK = [
  {
    name: 'React',
    label: 'Bibliothèque UI',
    icon: (
      <>
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="3.5" />
        <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(120 12 12)" />
      </>
    ),
  },
  {
    name: 'Vue',
    label: 'Framework',
    icon: (
      <>
        <path d="M2 4l10 15L22 4h-4l-6 9-6-9z" />
        <path d="M6 4l6 9 6-9h-3l-3 5-3-5z" />
      </>
    ),
  },
  {
    name: 'JavaScript',
    label: 'Langage',
    icon: (
      <>
        <path d="M8 3H7a2 2 0 00-2 2v4a2 2 0 01-2 2 2 2 0 012 2v4a2 2 0 002 2h1" />
        <path d="M16 3h1a2 2 0 012 2v4a2 2 0 002 2 2 2 0 00-2 2v4a2 2 0 01-2 2h-1" />
      </>
    ),
  },
  {
    name: 'TypeScript',
    label: 'Langage',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M8 10h8M12 10v7" />
      </>
    ),
  },
  {
    name: 'HTML / CSS',
    label: 'Fondations',
    icon: (
      <>
        <path d="M8 7L3 12l5 5" />
        <path d="M16 7l5 5-5 5" />
        <path d="M14.5 4l-5 16" />
      </>
    ),
  },
  {
    name: 'Git',
    label: 'Versioning',
    icon: (
      <>
        <circle cx="7" cy="18" r="2" />
        <circle cx="7" cy="6" r="2" />
        <circle cx="17" cy="6" r="2" />
        <path d="M7 8v8M17 8v2a5 5 0 01-5 5H7" />
      </>
    ),
  },
  {
    name: 'Selenium WebDriver',
    label: 'Tests E2E',
    icon: (
      <>
        <path d="M21 12a9 9 0 00-9-9 9 9 0 00-6.3 2.6L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 009 9 9 9 0 006.3-2.6L21 16" />
        <path d="M21 21v-5h-5" />
      </>
    ),
  },
  {
    name: 'Mocha',
    label: 'Framework de test',
    icon: (
      <>
        <path d="M7 3h10l-2 13a4 4 0 01-4 3 4 4 0 01-4-3L7 3z" />
        <path d="M17 5h2a2 2 0 010 4h-2" />
        <path d="M5 20h14" />
      </>
    ),
  },
  {
    name: 'Playwright',
    label: 'Tests E2E',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 8h20" />
        <circle cx="5.5" cy="6" r="0.75" fill="currentColor" stroke="none" />
        <circle cx="8.5" cy="6" r="0.75" fill="currentColor" stroke="none" />
        <path d="M10 14.5l5-2.5-5-2.5v5z" fill="currentColor" stroke="none" />
      </>
    ),
  },
]

export default function Stack() {
  return (
    <>
      <section id="stack" className="stack">
        <div className="stack-label">
          <span>—</span>
          STACK TECHNIQUE
        </div>
        <h2 className="stack-title">Les outils de mon métier.</h2>
        <p className="stack-subtitle">
          Un socle moderne et maîtrisé, choisi pour la fiabilité et la clarté du code.
        </p>
        <div className="stack-grid">
          {STACK.map((item) => (
            <div key={item.name} className="stack-card">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                width={28}
                height={28}
                aria-hidden="true"
              >
                {item.icon}
              </svg>
              <div>
                <p className="stack-card-name">{item.name}</p>
                <p className="stack-card-label">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="stack-separator" aria-hidden="true" />
    </>
  )
}
