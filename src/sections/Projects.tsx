import { lazy, Suspense, useState } from 'react'
import { BookOpen, Github, Layers, X } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { Reveal, SectionHeading, Tilt } from '../components/Primitives'
import { Dialog } from '../components/Dialog'
const ProjectVisual = lazy(() => import('../visualizations/ProjectVisual'))
const filters = ['All work', 'Networking', 'Security', 'Learning'] as const

export default function Projects() {
  const [filter, setFilter] = useState<string>('All work')
  const [selected, setSelected] = useState<Project | null>(null)
  return (
    <section id="projects" className="section projects-section" tabIndex={-1}>
      <div className="container">
        <div className="section-header-row">
          <SectionHeading
            label="SELECTED WORK"
            title={
              <>
                Theory, put <span className="text-accent">to work.</span>
              </>
            }
          >
            Networks I’ve built. Systems I’ve explored. Lessons I’m carrying forward.
          </SectionHeading>
          <div className="project-filters" aria-label="Filter projects">
            {filters.map((item) => (
              <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="project-list">
          {projects
            .filter((project) => filter === 'All work' || project.category === filter)
            .map((project) => (
              <Reveal key={project.id}>
                <Tilt className={`project-card project-${project.id}`}>
                  <div className="project-copy">
                    <div className="project-meta">
                      <span className="project-category">{project.type}</span>
                      <span>{project.date}</span>
                    </div>
                    <h3>
                      {project.title.split('\n').map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </h3>
                    <p className="project-name">{project.subtitle}</p>
                    <p className="project-summary">{project.summary}</p>
                    <div className="tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-bottom">
                      <button
                        className="button secondary"
                        onClick={() => setSelected(project)}
                        aria-label={`Explore ${project.subtitle}`}
                      >
                        <BookOpen size={16} />
                        Explore project
                      </button>
                      <span className="project-role">{project.role}</span>
                    </div>
                  </div>
                  <div className="project-diagram">
                    <Suspense
                      fallback={
                        <div className="scene-fallback">
                          <Layers size={40} />
                        </div>
                      }
                    >
                      <ProjectVisual variant={project.visual} compact />
                    </Suspense>
                  </div>
                </Tilt>
              </Reveal>
            ))}
        </div>
        <p className="projects-footnote">
          Every diagram is illustrative. Academic assessments and personal labs are identified
          separately from professional employment.
        </p>
      </div>
      {selected && (
        <Dialog title={selected.subtitle} onClose={() => setSelected(null)} wide>
          <div className="case-study-meta">
            <span className="tag">{selected.type}</span>
            <span>{selected.date}</span>
            <span>{selected.role}</span>
            {selected.institution && <span>{selected.institution}</span>}
          </div>
          <p className="case-study-summary">{selected.summary}</p>
          <Suspense fallback={<p>Loading architecture…</p>}>
            <ProjectVisual variant={selected.visual} />
          </Suspense>
          <div className="case-study-grid">
            <div>
              <h3>Key contributions</h3>
              <ul className="contribution-list">
                {selected.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Engineering takeaways</h3>
              <p className="takeaways-note">Principles illustrated by this project</p>
              <ul className="contribution-list">
                {selected.takeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="tags">
            {selected.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div className="dialog-actions">
            {selected.githubUrl && (
              <a
                className="button secondary"
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                View repository
              </a>
            )}
            <button className="button secondary" onClick={() => setSelected(null)}>
              <X size={16} />
              Close project
            </button>
          </div>
        </Dialog>
      )}
    </section>
  )
}
