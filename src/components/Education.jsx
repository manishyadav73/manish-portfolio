import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { educationCopy, education } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  const reduced = useReducedMotion()
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 70%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [primary, ...rest] = education

  return (
    <section id="education" className="section section--tint">
      <div className="wrap">
        <SectionHeading
          label={educationCopy.label}
          title={educationCopy.title}
        />

        <div className="timeline" ref={trackRef}>
          <span className="timeline__rail" aria-hidden="true">
            <motion.span className="timeline__fill" style={{ scaleY: reduced ? 1 : fill }} />
          </span>

          <ol className="timeline__list">
            <li className="timeline__item">
              <Reveal as="div" className="timeline__when">
                <p className="timeline__year">{primary.period}</p>
                <p className="timeline__status">{primary.status}</p>
              </Reveal>
              <Reveal className="edu edu--main" delay={0.05}>
                <div className="edu__text">
                  <p className="edu__tag">{educationCopy.degree}</p>
                  <h3 className="edu__title">{primary.title}</h3>
                  <p className="edu__place">{primary.place}</p>
                  <p className="edu__loc">{primary.location}</p>
                </div>
                <div className="edu__metric">
                  <p className="edu__metric-label">{primary.metricLabel}</p>
                  <p className="edu__metric-value">{primary.metric}</p>
                </div>
              </Reveal>
            </li>

            {rest.map((item) => (
              <li key={item.id} className="timeline__item">
                <Reveal as="div" className="timeline__when">
                  <p className="timeline__year">{item.period}</p>
                </Reveal>
                <Reveal className="edu" delay={0.05}>
                  <div className="edu__text">
                    <h3 className="edu__title edu__title--sm">{item.title}</h3>
                    <p className="edu__place">{item.place}</p>
                  </div>
                  <div className="edu__metric edu__metric--sm">
                    <p className="edu__metric-label">{item.metricLabel}</p>
                    <p className="edu__metric-value">{item.metric}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
