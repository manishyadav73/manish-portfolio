import { aboutBlocks, aboutFocus, aboutStats, heroStack } from '../data/site'
import CountUp from './CountUp'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeading label="About" title="Building with intent, not just syntax." />

        <div className="about grid12">
          <Reveal as="ul" className="about__stats" aria-label="Highlights">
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
              I like systems that have to work outside a demo: products with real users, real data, and a
              clear reason to exist. Most of my time sits between frontend, backend, databases and AI/ML,
              tracing an idea from interface to API to the query that holds it together.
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
              <h3>Core stack</h3>
              <ul>
                {heroStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="about__focus">
              <h3>Focus areas</h3>
              <ul>
                {aboutFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="p" className="about__close">
              I am looking for software engineering roles where I can learn, contribute and collaborate,
              and leave the codebase clearer than I found it.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
