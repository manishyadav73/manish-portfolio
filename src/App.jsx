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
import Marquee from './components/Marquee'
import { appCopy, marqueeItems } from './data/site'


function App() {
  return (
    <div id="top" className="app">
      <a href="#projects" className="skip-link">
        {appCopy.skip}
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee items={marqueeItems} />
        <Projects />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
