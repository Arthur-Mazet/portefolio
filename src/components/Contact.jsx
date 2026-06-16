import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-label">
        <span>—</span>
        CONTACT
      </div>

      <h2 className="contact-title">Travaillons ensemble.</h2>
      <p className="contact-text">
        Je suis actuellement à la recherche d'un poste en QA Automation ou front-end. Si vous pensez que mon profil peut correspondre, n'hésitez pas à me contacter.
      </p>

      <a href="mailto:art.mazet92@gmail.com" className="contact-email">
        art.mazet92@gmail.com
      </a>

      <div className="contact-socials">
        <a href="#" className="contact-social-btn" aria-label="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
        <a href="#" className="contact-social-btn" aria-label="GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
          </svg>
        </a>
      </div>

      <div className="contact-footer">
        <div className="contact-separator" aria-hidden="true" />
        <p className="contact-copyright">© 2026 Arthur Mazet — Conçu & codé à la main.</p>
      </div>
    </section>
  )
}
