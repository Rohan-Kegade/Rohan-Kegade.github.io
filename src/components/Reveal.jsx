import { useReveal } from '../hooks'

/**
 * Wraps children in a div that fades+slides up on scroll into view.
 * @param {number} delay  - CSS transition delay in seconds
 * @param {string} className - extra class names
 */
export default function Reveal({ children, delay = 0, className = '', style = {} }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(24px)',
        transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
