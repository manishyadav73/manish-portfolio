import { education, educationCopy } from '../data/site'
import SectionHeading from './SectionHeading'
import '../styles/education.css'

function RouteBus() {
  return (
    <svg
      className="route-bus"
      viewBox="0 0 160 75"
      aria-hidden="true"
      stroke="#293f32"
      strokeWidth="2.6"
      strokeLinejoin="round"
    >
      <path d="M10 53 12 19q2-8 11-8l112-1q11 1 13 12l5 28-4 9-138 1Z" fill="#deb14d" />
      <path d="m18 20 99-1-1 19-100 1Z" fill="#a8baa2" />
      {[33, 50, 67, 84, 101].map((x) => (
        <path key={x} d={`M${x} 20v19`} />
      ))}
      <path d="m125 19 12 1 6 20-20-1Z" fill="#b4c1a7" />
      <path d="m12 43 134-1 1 6-135 2Z" fill="#9a412d" strokeWidth="1" />
      <path d="M8 55h145v7H8Z" fill="#6b7058" />
      {[39, 125].map((x) => (
        <g key={x}>
          <circle cx={x} cy="59" r="11" fill="#304238" />
          <circle cx={x} cy="59" r="5" fill="#d8ba7e" />
        </g>
      ))}
      <path d="M25 10V6l85-1v6M36 6v5m59-5v4" fill="none" />
    </svg>
  )
}
export default function Education() {
  return (
    <section tabIndex={-1} id="education" className="section route">
      <div className="wrap">
        <div className="route-head">
          <SectionHeading label={educationCopy.label} title={educationCopy.title} />
          <RouteBus />
        </div>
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
      </div>
    </section>
  )
}
