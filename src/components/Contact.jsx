import PostBox from './PostBox'
import '../styles/contact.css'
import { ArrowUpRight, Mail } from 'lucide-react'
import { contactCopy, profile } from '../data/site'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons'

const channels = [
  profile.email && {
    label: contactCopy.email,
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: contactCopy.github,
    value: contactCopy.projects,
    href: profile.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: contactCopy.linkedin,
    value: contactCopy.connect,
    href: profile.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: contactCopy.instagram,
    value: contactCopy.follow,
    href: profile.instagram,
    icon: InstagramIcon,
    external: true,
  },
].filter(Boolean)

export default function Contact() {
  return (
    <section tabIndex={-1} id="contact" className="contact-wrap">
      <div className="wrap">
        <div className="contact">
          <div className="contact__lead">
            <PostBox />
            <h2 className="contact__title">{contactCopy.title}</h2>
            <p className="contact__text">{contactCopy.note}</p>
          </div>

          <ul className="contact__list">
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
          </ul>
        </div>
      </div>
    </section>
  )
}
