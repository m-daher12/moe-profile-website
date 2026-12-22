import { GraduationCap } from 'lucide-react'
import { education } from '../data/education'
import { certifications } from '../data/certifications'
import { Reveal, SectionHeading, Tilt } from '../components/Primitives'
import { ChevronDown, ShieldCheck, ExternalLink } from 'lucide-react'

function CertificationMark({ mark }: { mark: string }) {
  if (mark === 'cisco')
    return (
      <span className="cisco-mark" aria-hidden="true">
        {[10, 18, 25, 13, 32, 13, 25, 18, 10].map((h, i) => (
          <i key={i} style={{ height: h }} />
        ))}
      </span>
    )
  if (mark === 'fortinet')
    return (
      <span className="fortinet-mark" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
    )
  if (mark === 'semicolon')
    return (
      <span className="semicolon-mark" aria-hidden="true">
        ;
      </span>
    )
  return (
    <span className="htb-mark" aria-hidden="true">
      <svg viewBox="0 0 44 44">
        <path
          d="M22 3L39 13V32L22 42L5 32V13Z M5 13L22 23L39 13M22 23V42M13 8L30 18V28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </span>
  )
}
export default function Education() {
  return (
    <>
      <section id="education" className="section education-section" tabIndex={-1}>
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              label="THE FOUNDATION"
              title={
                <>
                  An engineer’s education.
                  <br />
                  <span className="text-muted">A lifelong learner’s mindset.</span>
                </>
              }
            />
            <GraduationCap className="section-symbol" size={62} strokeWidth={0.8} />
          </div>
          <div className="education-list">
            {education.map((item, i) => (
              <Reveal key={item.abbreviation} delay={i * 0.08}>
                <article className={`education-entry ${item.current ? 'current' : ''}`}>
                  <div className="university-monogram">
                    {item.abbreviation}
                    <span />
                  </div>
                  <div className="education-content">
                    <p>{item.university}</p>
                    <h3>{item.degree}</h3>
                    <span>{item.detail}</span>
                  </div>
                  <div className="education-status">
                    <span className={item.current ? 'status-current' : 'status-complete'}>
                      {item.current && <span />}
                      {item.status}
                    </span>
                    <span className="mono">
                      {item.current ? 'CONTINUING EDUCATION' : 'DEGREE COMPLETED'}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="certifications" className="section certifications-section" tabIndex={-1}>
        <div className="container">
          <SectionHeading
            label="CONTINUOUS GROWTH"
            title={
              <>
                Learning with <span className="text-accent">intent.</span>
              </>
            }
          >
            Professional certifications, focused training, and the next challenge.
          </SectionHeading>
          <div className="certifications-grid">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={(i % 3) * 0.06}>
                <Tilt className="certification-card">
                  <div className="cert-top">
                    <CertificationMark mark={cert.mark} />
                    <span className={`cert-status ${cert.status === 'Completed' ? 'earned' : ''}`}>
                      {cert.status === 'Completed' && <ShieldCheck size={13} />} {cert.status}
                    </span>
                  </div>
                  <p className="cert-category">{cert.category}</p>
                  <h3>{cert.name}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <details className="cert-details">
                    <summary>
                      <span>{cert.date || 'Ongoing'}</span>
                      <span>
                        Details <ChevronDown size={14} />
                      </span>
                    </summary>
                    <div>
                      <p>{cert.detail}</p>
                      {cert.credentialId && <p>Credential: {cert.credentialId}</p>}
                      {cert.image && (
                        <img src={cert.image} alt={`${cert.fullName} certificate`} loading="lazy" />
                      )}
                      {cert.credentialUrl && (
                        <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                          Verify credential <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </details>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
