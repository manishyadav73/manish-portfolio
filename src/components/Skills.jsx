import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../data/site'
import { easeOut } from '../lib/motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills() {
  const reduced = useReducedMotion()

  return (
    <section id="skills" className="section section--tint">
      <div className="wrap">
        <SectionHeading label="Skills" title="The tools I build with." />

        <div className="skills">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} className="skills__row grid12" delay={Math.min(index, 3) * 0.04}>
              <h3 className="skills__group">
                {group.title}
                <span>{group.skills.length}</span>
              </h3>
              <ul className="skills__list">
                {group.skills.map((skill, i) => (
                  <li key={skill} className="skill">
                    <motion.span
                      className="skill__text"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 36 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.8, ease: easeOut, delay: reduced ? 0 : 0.1 + i * 0.07 }}
                    >
                      {skill}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="skills__note">
          I focus on understanding the fundamentals behind the tools I use, while expanding my technical
          skill set through projects and problem solving.
        </Reveal>
      </div>
    </section>
  )
}
