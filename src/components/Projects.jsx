import { ShopLights } from '../motion/StreetLights'
import { StreetScene } from '../motion/StreetScene'
import { ArrowUpRight } from 'lucide-react'
import { campusDepartures, ferrywala, projectCopy, prognosai, supportingProjects } from '../data/site'
import MixPreview from './MixPreview'
import SectionHeading from './SectionHeading'
import { CounterWindow, FerryWindow, GaugeWindow } from './ShopWindows'
import '../styles/projects.css'

function Shop({ project, kind, id, children }) {
  return (
    <article className={`shop shop-${id}`} id={id}>
      <header className="shop-sign">
        <ShopLights index={Number(project.index)} />
        <p>
          <span>{project.index}</span>
          {kind}
        </p>
        <h3>{project.name}</h3>
      </header>
      {children}
      <div className="shop-body">
        <p className="shop-summary">{project.summary}</p>
        {project.description && <p>{project.description}</p>}
        {project.detail && <p>{project.detail}</p>}
        {project.features && (
          <ul className="shop-features">
            {project.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <ul className="shop-tools" aria-label={projectCopy.tech}>
          {(project.tech || project.focus).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {(project.live || project.github) && (
          <div className="shop-links">
            {[[project.live, projectCopy.live], [project.github, projectCopy.github]]
              .filter(([url]) => url)
              .map(([url, label]) => (
                <a key={url} className="proj__link" href={url} target="_blank" rel="noreferrer"
                  aria-label={`${label} · ${project.name}`}>
                  {label}<ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const [scrap, hotel] = supportingProjects
  return (
    <section id="projects" tabIndex={-1} className="section market">
      <div className="wrap">
        <SectionHeading
          label={projectCopy.label}
          title={projectCopy.title}
          description={projectCopy.description}
        />
        <MixPreview />
        <div className="shop-row">
          <Shop project={ferrywala} kind={ferrywala.kind} id="ferrywala">
            <StreetScene kind="ferrywala">
              <FerryWindow />
            </StreetScene>
          </Shop>
          <Shop project={scrap} kind={projectCopy.operations} id="ewaste">
            <CounterWindow />
          </Shop>
          <Shop project={hotel} kind={projectCopy.booking} id="hotel">
            <CounterWindow hotel />
          </Shop>
          <Shop project={prognosai} kind={prognosai.kind} id="prognosai">
            <StreetScene kind="prognosai">
              <GaugeWindow />
            </StreetScene>
          </Shop>
          <Shop project={campusDepartures} kind={campusDepartures.kind} id="campus-departures">
            <img className="campus-cover" src="/studio/campus.webp" width="764" height="335"
              loading="lazy" decoding="async" alt="" />
          </Shop>
        </div>
      </div>
    </section>
  )
}
