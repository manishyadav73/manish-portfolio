import { ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/site'
import Reveal from './Reveal'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons'

const channels = [
  profile.email && {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  { label: 'GitHub', value: 'View my projects', href: profile.github, icon: GitHubIcon, external: true },
  { label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin, icon: LinkedInIcon, external: true },
  { label: 'Instagram', value: 'Follow me', href: profile.instagram, icon: InstagramIcon, external: true },
].filter(Boolean)

export default function Contact() {
  return (
    <section id="contact" className="contact-wrap">
      <div className="wrap">
        <div className="contact">
          <span className="contact__glow" aria-hidden="true" />
          <div className="contact__grid grid12">
            <div className="contact__lead">
              <Reveal as="h2" className="contact__title">
                Let&apos;s build something useful.
              </Reveal>
              <Reveal as="p" className="contact__text" delay={0.08}>
                I&apos;m open to software development opportunities, internships, collaborations, and
                interesting technical projects.
              </Reveal>
            </div>

            <Reveal as="ul" className="contact__list" delay={0.12}>
              {channels.map((channel) => {
                const Icon = channel.icon
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noreferrer' : undefined}
                      className="channel"
                    >
                      <span className="channel__icon">
                        <Icon size={18} />
                      </span>
                      <span className="channel__text">
                        <b>{channel.label}</b>
                        <span>{channel.value}</span>
                      </span>
                      <span className="channel__arrow" aria-hidden="true">
                        <ArrowUpRight size={20} />
                      </span>
                    </a>
                  </li>
                )
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
