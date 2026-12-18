import { useEffect, useRef } from 'react'
import styles from './CursorGlow.module.css'

// A soft accent-coloured light that follows the mouse, brightening whatever it passes over.
export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    // Only on devices with a real mouse; touch screens have no cursor to follow
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const el = ref.current
    let frame = 0
    let x = 0
    let y = 0

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--x', `${x}px`)
        el.style.setProperty('--y', `${y}px`)
        el.classList.add(styles.visible)
        frame = 0
      })
    }
    const onLeave = () => el.classList.remove(styles.visible)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <div ref={ref} className={styles.glow} aria-hidden="true" />
}
