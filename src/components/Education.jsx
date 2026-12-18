import Reveal from './Reveal'
import { EDUCATION } from '../data'
import styles from './Education.module.css'

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal><p className="sec-label">Background</p></Reveal>
      <Reveal delay={0.1}><h2 className="sec-title">Education</h2></Reveal>

      <div className={styles.grid}>
        {EDUCATION.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <div className={styles.card}>
              <p className={styles.year}>{e.year}</p>
              <h3 className={styles.degree}>{e.degree}</h3>
              <p className={styles.institution}>{e.institution}</p>
              <p className={styles.grade}>{e.grade}</p>
            </div>
          </Reveal>
        ))}
      </div>

    </section>
  )
}
