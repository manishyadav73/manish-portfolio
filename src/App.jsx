import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Marquee from './components/Marquee'
import { heroStack } from './data/site'

const marqueeItems = [...heroStack, 'REST APIs', 'Python']

function App() {
  return (
    <div id="top" className="app">
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee items={marqueeItems} />
        <About />
        <Education />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
