import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { MotionConfig } from 'motion/react'

const PreferencesContext = createContext({ reduced: false, systemReduced: false, toggle: () => {} })
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [userReduced, setUserReduced] = useState(() => {
    try {
      return localStorage.getItem('md-reduced-motion') === 'true'
    } catch {
      return false
    }
  })
  const reduced = systemReduced || userReduced
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const handler = () => setSystemReduced(query.matches)
    query.addEventListener('change', handler)
    return () => query.removeEventListener('change', handler)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reduced)
    const visibility = () => {
      document.documentElement.dataset.hidden = String(document.hidden)
    }
    visibility()
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [reduced])
  const toggle = () => {
    setUserReduced((value) => {
      try {
        localStorage.setItem('md-reduced-motion', String(!value))
      } catch {
        /* Storage is optional. */
      }
      return !value
    })
  }
  return (
    <PreferencesContext.Provider value={{ reduced, systemReduced, toggle }}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
    </PreferencesContext.Provider>
  )
}
export const usePreferences = () => useContext(PreferencesContext)
