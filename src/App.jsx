import Nav        from './components/Nav'
import Hero       from './components/Hero'
import Skills     from './components/Skills'
import Experience from './components/Experience'
import Projects   from './components/Projects'
import Education  from './components/Education'
import Contact    from './components/Contact'
import Footer     from './components/Footer'
import CursorGlow from './components/CursorGlow'
import WaterRipples from './components/WaterRipples'

export default function App() {
  return (
    <>
      <WaterRipples />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
