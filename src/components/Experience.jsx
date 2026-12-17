import '../styles/experience.css'
import { experienceCopy, experience } from '../data/site'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <div className="xp grid12">
          <Reveal className="xp__meta">
            <p className="xp__label">{experienceCopy.label}</p>
            <p className="xp__kind">{experience.kind}</p>
            <p className="xp__role">{experience.role}</p>
          </Reveal>

          <div className="xp__main">
            <Reveal as="h2" className="xp__org">
              {experience.org}
            </Reveal>
            <Reveal as="p" className="xp__summary" delay={0.06}>
              {experience.summary}
            </Reveal>

            <div className="xp__cols">
              <Reveal className="xp__col" delay={0.05}>
                <h3>{experienceCopy.did}</h3>
                <ul>
                  {experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="xp__col" delay={0.12}>
                <h3>{experienceCopy.focus}</h3>
                <ul>
                  {experience.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
