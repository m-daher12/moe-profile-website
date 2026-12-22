import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'motion/react'
import {
  Github,
  Linkedin,
  Download,
  MapPin,
  ChevronDown,
  ShieldCheck,
  Network,
  Terminal,
} from 'lucide-react'
import { MagneticLink } from '../components/Primitives'
import { profile } from '../data/profile'
import { socials } from '../data/socials'
import { assetUrl, site } from '../config/site'
import { usePreferences } from '../hooks/usePreferences'
const NetworkScene = lazy(() => import('../visualizations/NetworkScene'))

export default function Hero() {
  const [specialty, setSpecialty] = useState(0)
  const { reduced } = usePreferences()
  const heroRef = useRef<HTMLElement>(null)
  const inView = useInView(heroRef)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const parallax = useTransform(scrollYProgress, [0, 1], [0, 55])
  useEffect(() => {
    if (reduced || !inView) return
    const interval = setInterval(() => {
      if (!document.hidden) setSpecialty((i) => (i + 1) % profile.specialties.length)
    }, 3400)
    return () => clearInterval(interval)
  }, [reduced, inView])
  return (
    <section ref={heroRef} id="home" className="hero" tabIndex={-1}>
      <div className="hero-grid" />
      <div className="hero-content container">
        <div className="hero-copy">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <p className="hero-location">
              <MapPin size={13} /> BASED IN LEBANON <span className="location-line" /> BUILT ON
              CURIOSITY
            </p>
          </motion.div>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>Mohammad</span>
            <span className="surname">
              Daher<span className="name-period">.</span>
            </span>
          </motion.h1>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <h2 className="hero-title">Networking &amp; Security Engineer</h2>
            <div className="rotating-line">
              <span className="bracket">[</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={specialty}
                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {profile.specialties[specialty]}
                </motion.span>
              </AnimatePresence>
              <span className="rotating-cursor" />
              <span className="bracket">]</span>
            </div>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <MagneticLink href="#projects" className="primary">
                Explore my projects
              </MagneticLink>
              <MagneticLink
                href={assetUrl(site.cvPath)}
                className="secondary"
                download="Mohammad_Daher_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} />
                Download CV
              </MagneticLink>
            </div>
            <div className="hero-connect">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <Github size={19} />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} />
              </a>
              <span />
              <a href="#contact" className="contact-text">
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="hero-art"
          style={{ y: reduced ? 0 : parallax }}
          initial={reduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.25 }}
        >
          <Suspense
            fallback={
              <div className="scene-fallback">
                <Network size={60} strokeWidth={0.7} />
              </div>
            }
          >
            <NetworkScene />
          </Suspense>
        </motion.div>
      </div>
      <div className="hero-bottom container">
        <a className="scroll-cue" href="#about">
          <span className="scroll-cue-icon">
            <ChevronDown size={14} />
          </span>
          <span>SCROLL TO EXPLORE</span>
        </a>
        <div className="hero-principles">
          <span>
            <Network size={14} /> Connected by design
          </span>
          <span>
            <ShieldCheck size={14} /> Secure by default
          </span>
          <span>
            <Terminal size={14} /> Always learning
          </span>
        </div>
      </div>
    </section>
  )
}
