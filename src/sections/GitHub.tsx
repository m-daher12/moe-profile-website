import { useRef } from 'react'
import { useInView } from 'motion/react'
import { Github, GitFork, Star, RefreshCw, BookOpen } from 'lucide-react'
import { useRepositories } from '../hooks/useRepositories'
import { socials } from '../data/socials'
import { Reveal, SectionHeading } from '../components/Primitives'

export default function GitHub() {
  const ref = useRef<HTMLElement>(null)
  const enabled = useInView(ref, { once: true, margin: '250px' })
  const { status, repositories, retry } = useRepositories(enabled)
  return (
    <section ref={ref} className="section github-section" aria-labelledby="github-heading">
      <div className="container">
        <div className="section-header-row">
          <SectionHeading
            label="OUT IN THE OPEN"
            title={<span id="github-heading">The work continues.</span>}
          >
            Public repositories, directly from GitHub.
          </SectionHeading>
          <a
            className="button secondary"
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={17} />
            View GitHub profile
          </a>
        </div>
        <div aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' ? (
            <div className="repository-grid" aria-label="Loading GitHub repositories">
              {[0, 1, 2].map((n) => (
                <div key={n} className="repository-skeleton">
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : status === 'success' ? (
            <div className="repository-grid">
              {repositories.map((repo) => (
                <Reveal key={repo.id}>
                  <a
                    className="repository"
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="repository-title">
                      <BookOpen size={18} />
                      <h3>{repo.name}</h3>
                      <GitFork size={15} />
                    </div>
                    <p>{repo.description || 'Explore the source and project details on GitHub.'}</p>
                    <div className="repository-meta">
                      <span>{repo.language || 'Repository'}</span>
                      <span>
                        <Star size={13} />
                        {repo.stargazers_count}
                      </span>
                      <time dateTime={repo.updated_at}>
                        Updated{' '}
                        {new Intl.DateTimeFormat('en', {
                          month: 'short',
                          year: 'numeric',
                          timeZone: 'UTC',
                        }).format(new Date(repo.updated_at))}
                      </time>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="github-fallback">
              <Github size={30} strokeWidth={1.3} />
              <div>
                <h3>
                  {status === 'error'
                    ? 'GitHub is taking a moment.'
                    : 'More work, as it becomes public.'}
                </h3>
                <p>
                  {status === 'error'
                    ? 'Public repositories could not be loaded. You can still explore the profile directly.'
                    : 'There are no public, non-fork repositories to show right now. Visit the profile for the latest activity.'}
                </p>
              </div>
              {status === 'error' && (
                <button className="button secondary" onClick={retry}>
                  <RefreshCw size={15} />
                  Try again
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
