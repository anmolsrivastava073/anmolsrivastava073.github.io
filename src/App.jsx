import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Contributions from './components/Contributions' // Renamed component
import Skills from './components/Skills'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AmbientCanvas from './components/AmbientCanvas'
import CommandPalette from './components/CommandPalette'
import MacCursor from './components/MacCursor'
import Preloader from './components/Preloader'
import NotFound from './components/NotFound'
import { AnimatePresence } from 'framer-motion'

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  const isNotFound = pathname !== '/' && pathname !== '/index.html'

  // Listen for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setPaletteOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <MacCursor />

      {isNotFound ? (
        <NotFound />
      ) : (
        <>
          <AnimatePresence>
            {loading && <Preloader onDone={() => setLoading(false)} />}
          </AnimatePresence>
          <AmbientCanvas />

          {/* Quick Search / Command Dialog */}
          <CommandPalette
            isOpen={paletteOpen}
            onClose={() => setPaletteOpen(false)}
          />

          <div className="min-h-screen flex flex-col relative z-10">
            <Navbar onOpenPalette={() => setPaletteOpen(true)} ready={!loading} />
            
            <main className="flex-grow">
              <Hero ready={!loading} />
              <About />
              <Experience />
              <Contributions />
              <Skills />
              <Projects />
              <Resume />
              <Contact />
            </main>
            
            <Footer />
          </div>
        </>
      )}
    </>
  )
}

export default App
