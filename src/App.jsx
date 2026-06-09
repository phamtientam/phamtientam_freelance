import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/ui/Navbar'
import HeroMorph from './components/sections/HeroMorph'
import Skills from './components/sections/Skills'
import About from './components/sections/About'
import Credentials from './components/sections/Credentials'
import Services from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import Projects from './components/sections/Projects'
import Process from './components/sections/Process'
import WhyMe from './components/sections/WhyMe'
import Contact from './components/sections/Contact'
import Footer from './components/ui/Footer'
import Cursor from './components/ui/Cursor'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    ScrollTrigger.defaults({ toggleActions: 'play none none none' })
    ScrollTrigger.refresh()
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <div className="app">
      <Cursor />
      <Navbar />
      <main>
        <HeroMorph />
        <Skills />
        <About />
        <Credentials />
        <Services />
        <Portfolio />
        <Projects />
        <Process />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
