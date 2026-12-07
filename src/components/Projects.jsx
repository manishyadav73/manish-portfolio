
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ferrywala, prognosai, supportingProjects } from '../data/site'
import MixPreview from './MixPreview'
import TiltCard from './TiltCard'
import SectionHeading from './SectionHeading'

const [ewaste, hotel] = supportingProjects

function TechLine({ items }) {
  return (
    <ul className="proj__tech" aria-label="Technologies">
      {items.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  )
}

function ProjectHead({ index, kind }) {
  return (
    <div className="proj__top">
      <span className="proj__index">{index}</span>
      <span className="proj__kind">{kind}</span>
    </div>
  )
}

function FerryArt() {
  const [vendor, api, customer] = ferrywala.nodes

  return (
    <div className="art art--night art--ferry" aria-hidden="true">
      <div className="art__zoom">
        <div className="ferry">
          <div className="ferry__node">
            <p>{vendor.title}</p>
            <span>{vendor.note}</span>
          </div>

          <i className="ferry__link" />

          <div className="ferry__node ferry__node--core">
            <p>{api.title}</p>
            <span>{api.note}</span>
            <b className="ferry__db">MySQL</b>
          </div>

          <i className="ferry__link" />

          <div className="ferry__node">
            <p>{customer.title}</p>
            <span>{customer.note}</span>
          </div>
        </div>

        <p className="ferry__live">WebSocket order updates</p>
      </div>
    </div>
  )
}

function LedgerArt() {
  return (
    <div className="art art--lavender" aria-hidden="true">
      <div className="art__zoom ledger">
        {ewaste.focus.map((label, row) => (
          <div key={label} className="ledger__row">
            <span>{label}</span>
            <i>
              {Array.from({ length: 8 }, (_, cell) => (
                <b
                  key={cell}
                  className={cell < 3 + ((row * 2 + 1) % 5) ? 'on' : ''}
                />
              ))}
            </i>
          </div>
        ))}
      </div>
    </div>
  )
}

const bookedCells = new Set([
  2, 3, 4, 8, 9, 15, 16, 17, 18, 22, 23, 25,
])

function CalendarArt() {
  return (
    <div className="art art--paper" aria-hidden="true">
      <div className="art__zoom">
        <div className="booking">
          {Array.from({ length: 28 }, (_, cell) => (
            <b
              key={cell}
              className={bookedCells.has(cell) ? 'on' : ''}
            />
          ))}
        </div>

        <ul className="booking__legend">
          {hotel.focus.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function RulArt({ reduced }) {
  const curve =
    'M0 230 C70 210 90 180 150 195 S230 225 280 165 S350 120 400 145 S470 185 520 125 S600 80 650 105 S720 75 800 40'

  return (
    <div className="art art--night art--rul" aria-hidden="true">
      <div className="art__zoom">
        <svg
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
          className="rul__svg"
        >
          <defs>
            <linearGradient id="rulFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#8B7CF0" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#8B7CF0" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={`${curve} V300 H0 Z`} fill="url(#rulFill)" />

          <motion.path
            d={curve}
            fill="none"
            stroke="#B9AEFF"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: reduced ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduced ? 0 : 2,
              ease: 'easeInOut',
            }}
          />
        </svg>

        <div className="rul__models">
          {prognosai.models.map(([model, type, name]) => (
            <div key={model} className="rul__model">
              <div>
                <p>{model}</p>
                <span>{name}</span>
              </div>
              <b>{type}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const reduced = useReducedMotion()

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHeading
          label="Projects"
          title="Selected work."
          description="Find a street vendor, mix two tracks or explore how sensor readings become a maintenance forecast."
        />

        <MixPreview />
        <div className="projects grid12">
          <TiltCard span="lg" className="proj--ferry">
            <FerryArt />

            <div className="proj__body">
              <ProjectHead
                index={ferrywala.index}
                kind={ferrywala.kind}
              />

              <h3 className="proj__name">{ferrywala.name}</h3>

              <p className="proj__lead">{ferrywala.description}</p>

              <p className="proj__text">{ferrywala.detail}</p>

              <ul className="proj__features">
                {ferrywala.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <TechLine items={ferrywala.tech} />

              <a
                href={ferrywala.github}
                target="_blank"
                rel="noopener noreferrer"
                className="proj__link"
              >
                View on GitHub
                <span aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </span>
              </a>

              <a
                href={ferrywala.live}
                target="_blank"
                rel="noopener noreferrer"
                className="proj__link"
              >
                Live Demo
                <span aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </span>
              </a>
            </div>
          </TiltCard>

          <TiltCard span="sm" className="proj--ewaste" delay={0.08}>
            <LedgerArt />

            <div className="proj__body">
              <ProjectHead
                index={ewaste.index}
                kind="Operations tool"
              />

              <h3 className="proj__name proj__name--sm">
                {ewaste.name}
              </h3>

              <p className="proj__text">{ewaste.summary}</p>

              <TechLine items={ewaste.focus} />
            </div>
          </TiltCard>

          <TiltCard span="sm" className="proj--hotel">
            <CalendarArt />

            <div className="proj__body">
              <ProjectHead
                index={hotel.index}
                kind="Booking system"
              />

              <h3 className="proj__name proj__name--sm">
                {hotel.name}
              </h3>

              <p className="proj__text">{hotel.summary}</p>

              <TechLine items={hotel.focus} />
            </div>
          </TiltCard>

          <TiltCard
            span="lg"
            id="prognosai"
            className="proj--rul"
            delay={0.08}
          >
            <RulArt reduced={reduced} />

            <div className="proj__body">
              <ProjectHead
                index={prognosai.index}
                kind={prognosai.kind}
              />

              <h3 className="proj__name">{prognosai.name}</h3>

              <p className="proj__lead">{prognosai.summary}</p>

              <p className="proj__text">{prognosai.detail}</p>

              <TechLine items={prognosai.tech} />
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
