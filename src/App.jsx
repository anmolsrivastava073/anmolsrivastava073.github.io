import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contributions from './components/Contributions'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'

function App() {
  const [showPreloader, setShowPreloader] = useState(true)
  const [cmdOpen, setCmdOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''
  }, [])

  return (
    <>
      <AnimatePresence>
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      <div className="relative min-h-screen w-full overflow-x-hidden antialiased bg-[#060608] text-[#f5f5f7] selection:bg-[#2997ff] selection:text-white">
        {/* Editorial Hairline Top Scroll Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#2997ff] via-white to-[#2997ff]"
          style={{ scaleX }}
        />

        <CommandPalette open={cmdOpen} setOpen={setCmdOpen} />
        <Navbar onOpenCommand={() => setCmdOpen(true)} />

        {/* Structured Editorial Architecture */}
        <main className="relative z-10 w-full flex flex-col">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Contributions />
          <Resume />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App
