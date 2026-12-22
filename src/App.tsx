import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Navigation } from './components/Navigation'
import { Logo } from './components/Primitives'
import { usePreferences } from './hooks/usePreferences'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Education from './sections/Education'
import GitHub from './sections/GitHub'
import Resume from './sections/Resume'
import Contact, { Footer } from './sections/Contact'

export default function App() {
  const { reduced } = usePreferences()
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('md-intro-seen')
    } catch {
      return false
    }
  })
  useEffect(() => {
    const timer = setTimeout(
      () => {
        setLoading(false)
        try {
          sessionStorage.setItem('md-intro-seen', 'true')
        } catch {
          /* Optional session preference. */
        }
      },
      reduced ? 0 : 850,
    )
    return () => clearTimeout(timer)
  }, [reduced])
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <AnimatePresence>
        {loading && !reduced && (
          <motion.div
            className="intro-loader"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Logo />
            <div className="loader-sweep" />
            <span className="mono">MAKING CONNECTIONS</span>
          </motion.div>
        )}
      </AnimatePresence>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <GitHub />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
