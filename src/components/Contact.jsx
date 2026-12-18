import Reveal from './Reveal'
import { CONTACT } from '../data'
import styles from './Contact.module.css'

const LINKS = [
  { label: 'LinkedIn ↗',      href: CONTACT.linkedin, external: true },
  { label: 'GitHub ↗',        href: CONTACT.github,   external: true },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <Reveal><p className={`sec-label ${styles.label}`}>Let's talk</p></Reveal>

      <Reveal delay={0.1}>
        <h2 className={styles.big}>
          Available for<br />
          <span className={styles.accent}>new opportunities</span>
        </h2>
      </Reveal>

      <Reveal delay={0.2}>
        <p className={styles.sub}>
          Mumbai, India · Open to Relocate
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className={styles.links}>
          {LINKS.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              className={styles.link}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
