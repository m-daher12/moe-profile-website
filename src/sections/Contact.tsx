import { useRef, useState, useEffect } from 'react'
import { Github, Linkedin, Mail, Copy, Check, ChevronUp, Pause, Play, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { socials } from '../data/socials'
import { Ambient, Logo, MagneticLink, Reveal } from '../components/Primitives'
import { usePreferences } from '../hooks/usePreferences'

export default function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopyState('idle'), 5000)
  }
  return (
    <section id="contact" className="contact-section section" tabIndex={-1}>
      <Ambient className="contact-network">
        <svg viewBox="0 0 1400 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i}>
              <path
                d={`M${i * 240 - 30} 0L700 340L${i * 240 - 30} 550`}
                fill="none"
                stroke="#27603d"
                strokeWidth=".6"
              />
              <path
                className="contact-flow"
                d={`M${i * 240 - 30} 0L700 340`}
                fill="none"
                stroke="#00ff88"
                strokeWidth="1.1"
                strokeDasharray="5 650"
                style={{ animationDelay: `${-i * 0.7}s` }}
              />
            </g>
          ))}
          <circle cx="700" cy="340" r="120" fill="none" stroke="#1c4c31" strokeWidth=".7" />
          <circle cx="700" cy="340" r="210" fill="none" stroke="#173c28" strokeWidth=".6" />
        </svg>
      </Ambient>
      <div className="container contact-content">
        <Reveal>
          <p className="eyebrow">
            <span />
            THE NEXT CONNECTION
          </p>
          <h2>
            Let’s build
            <br />
            something <em>secure.</em>
          </h2>
          <p className="contact-description">
            Have a network to build, a challenge to explore,
            <br />
            or an opportunity to share? Let’s talk.
          </p>
          <div className="contact-email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="icon-button" onClick={copy} aria-label="Copy email address">
              {copyState === 'copied' ? <Check size={19} /> : <Copy size={19} />}
            </button>
          </div>
          <span className="copy-feedback" role="status">
            {copyState === 'copied'
              ? 'Email copied to clipboard.'
              : copyState === 'error'
                ? 'Select the email address to copy it, or use Email me.'
                : ' '}
          </span>
          <div className="contact-actions">
            <MagneticLink className="primary" href={`mailto:${profile.email}`}>
              <Mail size={16} />
              Email me
            </MagneticLink>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
          <span className="contact-location">
            <MapPin size={13} />
            Lebanon · Open to connections worldwide
          </span>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const { reduced, systemReduced, toggle } = usePreferences()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="footer-brand" aria-label="Mohammad Daher — back to top">
            <Logo />
            <span>
              Mohammad Daher<small>Networking &amp; Security Engineer</small>
            </span>
          </a>
          <div className="footer-links">
            <a href={socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="#contact">Contact</a>
            <a href="#home" className="back-top" aria-label="Back to top">
              <ChevronUp size={18} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Mohammad Daher.</p>
          <span>Thoughtful networks. Resilient systems.</span>
          <button
            className="motion-toggle"
            disabled={systemReduced}
            onClick={toggle}
            aria-pressed={reduced}
            title="Your device’s reduced-motion preference is always respected"
          >
            {reduced ? <Play size={13} /> : <Pause size={13} />}Reduced motion:{' '}
            {systemReduced ? 'system' : reduced ? 'on' : 'off'}
          </button>
        </div>
      </div>
    </footer>
  )
}
