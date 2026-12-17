import { aboutCopy, aboutBlocks, aboutFocus, aboutStats, heroStack } from '../data/site'
import CountUp from './CountUp'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeading label={aboutCopy.label} title={aboutCopy.title} />

        <div className="about grid12">
          <Reveal as="ul" className="about__stats" aria-label={aboutCopy.highlights}>
            {aboutStats.map((stat) => (
              <li key={stat.label} className="stat">
                <p className="stat__value">
                  <CountUp value={stat.value} />
                </p>
                <div>
                  <p className="stat__label">{stat.label}</p>
                  <p className="stat__note">{stat.note}</p>
                </div>
              </li>
            ))}
          </Reveal>

          <div className="about__body">
            <Reveal as="p" className="about__lead">
              {aboutCopy.lead}
            </Reveal>

            <div className="about__blocks">
              {aboutBlocks.map((block, index) => (
                <Reveal key={block.title} delay={index * 0.08} className="about__block">
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="about__stack">
              <h3>{aboutCopy.stack}</h3>
              <ul>
                {heroStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="about__focus">
              <h3>{aboutCopy.focus}</h3>
              <ul>
                {aboutFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="p" className="about__close">
              {aboutCopy.close}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
