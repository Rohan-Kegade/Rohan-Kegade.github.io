import Reveal from './Reveal'
import { PROJECTS } from '../data'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal><p className="sec-label">Things I've built</p></Reveal>
      <Reveal delay={0.1}><h2 className="sec-title">Projects</h2></Reveal>

      <div className={styles.grid}>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className={p.featured ? styles.featured : ''}>
            <div className={`${styles.card} ${p.featured ? styles.featuredCard : ''}`}>
              <p className={styles.num}>{p.num}</p>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <div className="tags" style={{ marginBottom: 22 }}>
                {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
