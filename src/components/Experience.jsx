import Reveal from './Reveal'
import { EXPERIENCE } from '../data'
import styles from './Experience.module.css'

const PROJECTS_REF = 'see Projects'

// Turn "see Projects" in a bullet into a link that scrolls to the Projects section
function withProjectsLink(text) {
  const i = text.indexOf(PROJECTS_REF)
  if (i === -1) return text
  return (
    <>
      {text.slice(0, i)}
      <a
        href="#projects"
        className={styles.inlineLink}
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        {PROJECTS_REF}
      </a>
      {text.slice(i + PROJECTS_REF.length)}
    </>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal><p className="sec-label">Where I've worked</p></Reveal>
      <Reveal delay={0.1}><h2 className="sec-title">Experience</h2></Reveal>

      <div className={styles.timeline}>
        {EXPERIENCE.map((exp, i) => (
          <Reveal key={exp.company} delay={i * 0.1}>
            <div className={styles.item}>
              <div className={styles.meta}>
                <span className={styles.company}>
                  {exp.company}
                  {exp.badge && (
                    <span className={styles.badge}>({exp.badge})</span>
                  )}
                </span>
                <span className={styles.period}>{exp.period}</span>
              </div>

              <p className={styles.role}>{exp.role}</p>

              <ul className={styles.bullets}>
                {exp.bullets.map((b, j) => {
                  // Bold the leading "Keyword:" label, if the bullet has one
                  const m = b.match(/^([^:]{1,40}):\s+(.*)$/s)
                  return (
                    <li key={j}>
                      {m ? (
                        <>
                          <strong className={styles.keyword}>{m[1]}:</strong> {withProjectsLink(m[2])}
                        </>
                      ) : (
                        withProjectsLink(b)
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
