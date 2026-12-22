import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Network, ShieldCheck, Terminal, Code2, Layers, Check } from 'lucide-react'
import { skillGroups } from '../data/skills'
import { Reveal, SectionHeading } from '../components/Primitives'
import { usePreferences } from '../hooks/usePreferences'

const icons = [Network, ShieldCheck, Terminal, Code2, Layers]
export default function Skills() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const group = skillGroups[active]
  const Icon = icons[active]
  const { reduced } = usePreferences()
  return (
    <section id="skills" className="section skills-section" tabIndex={-1}>
      <div className="container">
        <div className="section-header-row">
          <SectionHeading
            label="THE TOOLKIT"
            title={
              <>
                Built on fundamentals.
                <br />
                <span className="text-muted">Sharpened through practice.</span>
              </>
            }
          />
          <Reveal>
            <p className="side-note">
              A practical, evolving toolkit for
              <br />
              connected and secure systems.
            </p>
          </Reveal>
        </div>
        <Reveal>
          <div className="skill-tabs" role="tablist" aria-label="Technical skill categories">
            {skillGroups.map((g, i) => {
              const TabIcon = icons[i]
              return (
                <button
                  key={g.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  id={`tab-${g.id}`}
                  role="tab"
                  aria-selected={active === i}
                  aria-controls={`panel-${g.id}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    let next = i
                    if (e.key === 'ArrowRight') next = (i + 1) % skillGroups.length
                    else if (e.key === 'ArrowLeft')
                      next = (i + skillGroups.length - 1) % skillGroups.length
                    else if (e.key === 'Home') next = 0
                    else if (e.key === 'End') next = skillGroups.length - 1
                    else return
                    e.preventDefault()
                    setActive(next)
                    tabs.current[next]?.focus()
                  }}
                >
                  <TabIcon size={17} />
                  {g.name}
                  {active === i && (
                    <motion.span
                      className="tab-indicator"
                      layoutId="skill-indicator"
                      transition={{ duration: reduced ? 0 : 0.25 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={group.id}
              role="tabpanel"
              id={`panel-${group.id}`}
              aria-labelledby={`tab-${group.id}`}
              tabIndex={0}
              className="skill-panel"
              initial={{ opacity: 0, y: reduced ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="skill-introduction">
                <span className="skill-large-icon">
                  <Icon size={37} strokeWidth={1} />
                </span>
                <h3>{group.description}</h3>
                <p>{group.detail}</p>
                <span className="skill-subtitle mono">{group.fullName}</span>
              </div>
              <div className="skill-items">
                <p className="skill-level">PRACTICAL EXPERIENCE</p>
                <div className="skill-chips">
                  {group.practical.map((skill) => (
                    <span key={skill}>
                      <Check size={13} />
                      {skill}
                    </span>
                  ))}
                </div>
                {group.fundamentals.length > 0 && (
                  <>
                    <p className="skill-level fundamentals">FOUNDATIONAL KNOWLEDGE</p>
                    <div className="skill-chips foundational">
                      {group.fundamentals.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
