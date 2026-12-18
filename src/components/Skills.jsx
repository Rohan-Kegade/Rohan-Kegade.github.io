import Reveal from './Reveal'
import { SKILLS } from '../data'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal><p className="sec-label">What I work with</p></Reveal>
      <Reveal delay={0.1}><h2 className="sec-title">Skills</h2></Reveal>

      <div className={styles.grid}>
        {SKILLS.map((skill, i) => (
          <Reveal key={skill.title} delay={i * 0.07}>
            <div className={styles.card}>
              <p className={styles.cat}>{skill.cat}</p>
              <h3 className={styles.cardTitle}>{skill.title}</h3>
              <div className="tags">
                {skill.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
