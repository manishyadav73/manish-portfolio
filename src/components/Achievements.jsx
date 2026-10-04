import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="section section--tint">
      <div className="wrap">
        <SectionHeading
          label="Achievements"
          title="Proof of work."
          description="Competitive programming and problem solving beyond academic coursework."
        />

        <div className="award grid12">
          <Reveal className="award__text">
            <p className="award__event">TCS CodeVita, Season XIII</p>
            <p className="award__rank">
              5606
              <span>global rank</span>
            </p>
            <p className="award__copy">
              Secured a global rank in TCS CodeVita Season XIII, demonstrating competitive programming and
              problem-solving skills.
            </p>
            <ul className="award__tags">
              <li>Problem Solving</li>
              <li>Algorithms</li>
              <li>Competitive Programming</li>
            </ul>
          </Reveal>

          <Reveal className="award__media" delay={0.08}>
            <figure>
              <img
                src="/codevita-certificate.jpg"
                alt="TCS CodeVita Season XIII rank certificate"
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
