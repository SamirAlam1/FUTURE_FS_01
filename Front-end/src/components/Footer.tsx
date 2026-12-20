import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useProfile } from '../contexts/ProfileContext'

const NAV = [
  { label: 'Home',           href: '#hero' },
  { label: 'About',          href: '#about' },
  { label: 'Experience',     href: '#experience' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Contact',        href: '#contact' },
]

function GithubIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
}
function LinkedInIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
}
function ArrowUpIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
}

export default function Footer() {
  const { profile } = useProfile()
  const initials = (profile.name || '').split(' ').map(w => w[0] || '').join('').toUpperCase().slice(0, 2)
  const location = useLocation()
  const navigate = useNavigate()

  const scrollTo = (href: string) => {
    if (!href.startsWith('#')) return
    const id = href.slice(1)
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${id}`)
    }
  }

  const linkStyle = { color: 'var(--footer-muted)', textDecoration: 'none', transition: 'color 150ms var(--ease-out)' }
  const linkHover = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = 'var(--footer-text)' }
  const linkLeave = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = 'var(--footer-muted)' }

  return (
    <footer className="footer-dark">
      <div
        className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-8"
        style={{ borderTop: '1px solid var(--footer-border)' }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 mb-12">

          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold select-none"
                style={{ backgroundColor: 'var(--footer-text)', color: 'var(--footer-bg)' }}
              >
                {initials}
              </div>
              <span className="text-[14px] font-semibold" style={{ color: 'var(--footer-text)' }}>
                {profile.name || ''}
              </span>
            </div>
            <p
              className="text-small leading-relaxed mb-5"
              style={{ color: 'var(--footer-muted)', maxWidth: '220px' }}
            >
              Full-Stack Engineer. Building reliable products with the MERN stack.
            </p>
            <div className="flex items-center gap-2">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-8 h-8 flex items-center justify-center rounded-full border"
                  style={{ color: 'var(--footer-muted)', borderColor: 'var(--footer-border)', transition: 'color 150ms, border-color 150ms, transform 120ms var(--ease-spring)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--footer-text)'
                    e.currentTarget.style.borderColor = 'var(--footer-muted)'
                    e.currentTarget.style.transform = 'scale(1.08)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--footer-muted)'
                    e.currentTarget.style.borderColor = 'var(--footer-border)'
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  <GithubIcon />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 flex items-center justify-center rounded-full border"
                  style={{ color: 'var(--footer-muted)', borderColor: 'var(--footer-border)', transition: 'color 150ms, border-color 150ms, transform 120ms var(--ease-spring)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--footer-text)'
                    e.currentTarget.style.borderColor = 'var(--footer-muted)'
                    e.currentTarget.style.transform = 'scale(1.08)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--footer-muted)'
                    e.currentTarget.style.borderColor = 'var(--footer-border)'
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  <LinkedInIcon />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="text-caption font-semibold uppercase tracking-[0.12em] mb-4"
              style={{ color: 'var(--footer-muted)' }}
            >
              Navigation
            </p>
            <ul className="space-y-2.5">
              {NAV.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                    className="text-small link-underline"
                    style={linkStyle}
                    onMouseEnter={linkHover}
                    onMouseLeave={linkLeave}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="text-caption font-semibold uppercase tracking-[0.12em] mb-4"
              style={{ color: 'var(--footer-muted)' }}
            >
              Get in touch
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email || ''}`}
                  className="text-small link-underline"
                  style={linkStyle}
                  onMouseEnter={linkHover}
                  onMouseLeave={linkLeave}
                >
                  Email
                </a>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-small link-underline"
                  style={linkStyle}
                  onMouseEnter={linkHover}
                  onMouseLeave={linkLeave}
                >
                  All projects
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-6"
          style={{ borderTop: '1px solid var(--footer-border)' }}
        >
          <p className="text-small" style={{ color: 'var(--footer-muted)' }}>
            © {new Date().getFullYear()} {profile.name || ''}. Designed &amp; built with care.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/login"
              className="text-caption font-medium px-3 py-1.5 rounded-full border"
              style={{ color: 'var(--footer-muted)', borderColor: 'var(--footer-border)', transition: 'color 150ms, border-color 150ms' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--footer-text)'; e.currentTarget.style.borderColor = 'var(--footer-muted)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--footer-muted)'; e.currentTarget.style.borderColor = 'var(--footer-border)' }}
            >
              Admin
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-caption font-medium px-3 py-1.5 rounded-full border"
              style={{ color: 'var(--footer-muted)', borderColor: 'var(--footer-border)', transition: 'color 150ms, border-color 150ms, transform 120ms var(--ease-spring)' }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--footer-text)'
                e.currentTarget.style.borderColor = 'var(--footer-muted)'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--footer-muted)'
                e.currentTarget.style.borderColor = 'var(--footer-border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
              aria-label="Back to top"
            >
              Back to top <ArrowUpIcon />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
