import RouteJourney from '../motion/RouteJourney'
import { education, educationCopy } from '../data/site'
import SectionHeading from './SectionHeading'
import '../styles/education.css'

export default function Education() {
  return (
    <section tabIndex={-1} id="education" className="section route">
      <div className="wrap">
        <div className="route-head">
          <SectionHeading label={educationCopy.label} title={educationCopy.title} />
        </div>
        <RouteJourney>
          <ol className="route-stops">
            {[...education].reverse().map((stop) => (
              <li key={stop.id}>
                <div className="stop-plaque">
                  <p className="stop-period">{stop.period}</p>
                  {stop.status && <span>{stop.status}</span>}
                </div>
                <div className="stop-details">
                  {stop.featured && <small>{educationCopy.degree}</small>}
                  <h3>{stop.title}</h3>
                  <p>{stop.place}</p>
                  {stop.location && <p>{stop.location}</p>}
                </div>
                <div className="stop-score">
                  <b>{stop.metric}</b> {stop.metricLabel}
                </div>
              </li>
            ))}
          </ol>
        </RouteJourney>
      </div>
    </section>
  )
}
