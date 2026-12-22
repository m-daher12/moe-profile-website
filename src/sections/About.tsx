import { Network, ShieldCheck, Terminal, MapPin, GraduationCap, Languages } from 'lucide-react'
import { Ambient, Reveal, SectionHeading } from '../components/Primitives'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section about-section" tabIndex={-1}>
      <div className="container about-layout">
        <div>
          <SectionHeading
            label="THE PERSON BEHIND THE PACKETS"
            title={
              <>
                Curiosity is the starting point.
                <br />
                <span className="text-muted">Engineering is how I explore.</span>
              </>
            }
          />
          <Reveal>
            <p className="about-lead">{profile.about}</p>
            <p className="body-copy">{profile.summary}</p>
            <p className="body-copy">
              From enterprise network simulations to academic security assessments, I’m building a
              practice rooted in understanding systems, asking better questions, and learning by
              doing.
            </p>
            <div className="about-facts">
              <span>
                <MapPin size={16} />
                {profile.location}
              </span>
              <span>
                <Languages size={16} />
                Arabic · English
              </span>
              <span>
                <GraduationCap size={16} />
                Cybersecurity master’s student
              </span>
            </div>
          </Reveal>
        </div>
        <Reveal className="about-visual">
          <Ambient className="systems-orbit">
            <div className="orbit-label mono">MY ENGINEERING MINDSET</div>
            <div className="mindset-ring ring-outer" />
            <div className="mindset-ring ring-inner" />
            <div className="mindset-center">
              <span>Understand.</span>
              <span>Connect.</span>
              <span>
                Protect<span className="text-accent">.</span>
              </span>
            </div>
            <span className="mindset-node node-network">
              <Network size={22} />
            </span>
            <span className="mindset-node node-shield">
              <ShieldCheck size={22} />
            </span>
            <span className="mindset-node node-terminal">
              <Terminal size={22} />
            </span>
            <div className="orbit-caption">
              Good security starts with
              <br />
              knowing how things connect.
            </div>
          </Ambient>
        </Reveal>
      </div>
    </section>
  )
}
