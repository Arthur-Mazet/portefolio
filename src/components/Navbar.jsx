import './Navbar.css'

const ChakanaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8 0H16V8H24V16H16V24H8V16H0V8H8V0Z" />
    <circle cx="12" cy="12" r="3" fill="var(--beige)" />
  </svg>
)

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-stripe" aria-hidden="true" />
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">
          <ChakanaIcon />
          Arthur Mazet
        </a>
        <ul className="navbar-links">
          <li><a href="#apropos">À propos</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#projets">Projets</a></li>
          <li><a href="#contact" className="navbar-cta">Me contacter</a></li>
        </ul>
      </div>
    </nav>
  )
}
