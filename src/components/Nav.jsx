import { useScrollSpy, useScrolled } from '../hooks'
import styles from './Nav.module.css'

const NAV_ITEMS = [
  { label: 'Skills',      id: 'skills' },
  { label: 'Experience',  id: 'experience' },
  { label: 'Projects',    id: 'projects' },
  { label: 'Education',   id: 'education' },
  { label: 'Contact',     id: 'contact' },
]

const SECTION_IDS = ['hero', ...NAV_ITEMS.map((n) => n.id)]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  const scrolled = useScrolled()
  const active = useScrollSpy(SECTION_IDS)

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <button
        className={styles.logo}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        RK<span className={styles.dot}>.</span>
      </button>

      <ul className={styles.links}>
        {NAV_ITEMS.map(({ label, id }) => (
          <li key={id}>
            <button
              className={`${styles.link} ${active === id ? styles.active : ''}`}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
