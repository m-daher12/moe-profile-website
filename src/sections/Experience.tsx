import { BriefcaseBusiness, MapPin } from 'lucide-react'
import { experience } from '../data/experience'
import { Reveal, SectionHeading } from '../components/Primitives'

export default function Experience() {
  return (
    <section id="experience" className="section experience-section" tabIndex={-1}>
      <div className="container experience-layout">
        <SectionHeading
          label="IN THE FIELD"
          title={
            <>
              Where theory
              <br />
              meets <span className="text-accent">reality.</span>
            </>
          }
        >
          Practical experience, real infrastructure,
          <br />
          and the details that matter.
        </SectionHeading>
        <div className="experience-timeline">
          {experience.map((job) => (
            <Reveal key={job.company} className="experience-entry">
              <span className="timeline-point">
                <BriefcaseBusiness size={17} />
              </span>
              <div className="experience-meta">
                <span className="mono">{job.period}</span>
                <span className="tag">Internship</span>
              </div>
              <h3>{job.role}</h3>
              <div className="employer">
                <strong>{job.company}</strong>
                <span>
                  <MapPin size={13} />
                  {job.location} · {job.arrangement}
                </span>
              </div>
              <p className="experience-summary">{job.summary}</p>
              <ul className="contribution-list">
                {job.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="tags">
                {job.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
