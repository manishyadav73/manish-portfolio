import '../styles/experience.css'
import { experienceCopy, experience } from '../data/site'

export default function Experience() {
  return (
    <section tabIndex={-1} id="experience" className="section experience">
      <div className="wrap">
        <div className="xp grid12">
          <div className="xp__meta">
            <p className="xp__label">{experienceCopy.label}</p>
            <p className="xp__kind">{experience.kind}</p>
            <p className="xp__role">{experience.role}</p>
          </div>

          <div className="xp__main">
            <h2 className="xp__org">{experience.org}</h2>
            <p className="xp__summary">{experience.summary}</p>

            <div className="xp__cols">
              <div className="xp__col">
                <h3>{experienceCopy.did}</h3>
                <ul>
                  {experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="xp__col">
                <h3>{experienceCopy.focus}</h3>
                <ul>
                  {experience.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
