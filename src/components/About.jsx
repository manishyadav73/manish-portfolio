import { aboutBlocks, aboutCopy, aboutFocus, aboutStats, heroStack, profile } from '../data/site'
import SectionHeading from './SectionHeading'
import '../styles/about.css'

export default function About() {
  return (
    <section tabIndex={-1} id="about" className="section about">
      <div className="wrap">
        <SectionHeading label={aboutCopy.label} title={aboutCopy.title} />
        <div className="about-layout">
          <aside className="about-register">
            <div className="register-head">
              <strong>{profile.role}</strong>
              <span>{profile.location}</span>
            </div>
            <ul aria-label={aboutCopy.highlights}>
              {aboutStats.map((stat) => (
                <li key={stat.label}>
                  <strong>{stat.value}</strong>
                  <div>
                    <h3>{stat.label}</h3>
                    <p>{stat.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
          <div className="about-copy">
            <p className="about-lead">{aboutCopy.lead}</p>
            {aboutBlocks.map((block) => (
              <div key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </div>
            ))}
            <div className="about-lists">
              {[
                [aboutCopy.stack, heroStack],
                [aboutCopy.focus, aboutFocus],
              ].map(([title, items]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="about-close">{aboutCopy.close}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
