import { heroCopy, marqueeItems, skillGroups, skillsCopy } from '../data/site'
import SectionHeading from './SectionHeading'
import '../styles/skills.css'

export default function Skills() {
  return (
    <section tabIndex={-1} id="skills" className="section skill-market">
      <div className="wrap">
        <SectionHeading label={skillsCopy.label} title={skillsCopy.title} />
        <div className="skill-boards">
          {skillGroups.map((group) => (
            <article className="price-board" key={group.title}>
              <h3>
                {group.title}
                <span>{group.skills.length}</span>
              </h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <ul className="tool-strip" aria-label={heroCopy.technologies}>
          {marqueeItems.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
        <p className="skills-note">{skillsCopy.note}</p>
      </div>
    </section>
  )
}
