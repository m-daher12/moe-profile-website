import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { Logo } from './Primitives'
import { assetUrl, site } from '../config/site'

export const navItems = [
  'Home',
  'About',
  'Skills',
  'Experience',
  'Projects',
  'Education',
  'Certifications',
  'Contact',
]
export function Navigation() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const current = navItems
        .map((name) => document.getElementById(name.toLowerCase()))
        .filter((el): el is HTMLElement => !!el)
        .filter((el) => el.getBoundingClientRect().top <= 180)
        .at(-1)
      if (current) setActive(current.id)
      const max = document.documentElement.scrollHeight - innerHeight
      document.documentElement.style.setProperty(
        '--scroll-progress',
        `${max > 0 ? window.scrollY / max : 0}`,
      )
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    menu.current?.querySelector('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
      if (e.key === 'Tab') {
        const links = [...(menu.current?.querySelectorAll<HTMLElement>('a') || [])]
        const first = button.current
        const last = links.at(-1)
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    const resize = () => {
      if (innerWidth >= 1100) setOpen(false)
    }
    addEventListener('keydown', onKey)
    addEventListener('resize', resize)
    return () => {
      document.body.style.overflow = before
      removeEventListener('keydown', onKey)
      removeEventListener('resize', resize)
    }
  }, [open])
  return (
    <header className={`navigation ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <nav aria-label="Main navigation" className="nav-inner">
        <a
          href="#home"
          aria-label="Mohammad Daher — home"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>
        <div className="desktop-links">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              aria-current={active === item.toLowerCase() ? 'location' : undefined}
            >
              {item}
            </a>
          ))}
        </div>
        <a
          className="nav-cv"
          href={assetUrl(site.cvPath)}
          download="Mohammad_Daher_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download size={15} /> <span>Download CV</span>
        </a>
        <button
          ref={button}
          className="mobile-toggle icon-button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="mobile-navigation" id="mobile-navigation" ref={menu}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              aria-current={active === item.toLowerCase() ? 'location' : undefined}
              onClick={() => {
                setOpen(false)
                requestAnimationFrame(() =>
                  document.getElementById(item.toLowerCase())?.focus({ preventScroll: true }),
                )
              }}
            >
              {item}
            </a>
          ))}
          <p>Based in Lebanon. Connected to the world.</p>
        </div>
      )}
      <div className="scroll-progress" />
    </header>
  )
}
