import '../styles/award.css'
import { awardCopy } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="section award-wall">
      <div className="wrap">
        <SectionHeading
          label={awardCopy.label}
          title={awardCopy.title}
          description={awardCopy.description}
        />

        <div className="award grid12">
          <Reveal className="award__text">
            <p className="award__event">{awardCopy.event}</p>
            <p className="award__rank">
              {awardCopy.rank}
              <span>{awardCopy.rankLabel}</span>
            </p>
            <p className="award__copy">
              {awardCopy.text}
            </p>
            <ul className="award__tags">
              <li>{awardCopy.problem}</li>
              <li>{awardCopy.algorithms}</li>
              <li>{awardCopy.competitive}</li>
            </ul>
          </Reveal>

          <Reveal className="award__media" delay={0.08}>
            <figure><a href={awardCopy.image} target="_blank" rel="noreferrer">
              <img
                src={awardCopy.image}
                alt={awardCopy.alt}
                width={1756} height={1243}
                loading="lazy"
              />
            </a></figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
