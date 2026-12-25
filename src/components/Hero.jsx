import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { FaGithub, FaRocket, FaEnvelope } from 'react-icons/fa6'

const TYPING_TITLES = [
  'Full Stack Web Developer',
  'Java & Spring Boot Specialist',
  'React & Modern Frontend Engineer',
  'CS Undergrad @ Manipal University Jaipur'
]

function Hero({ ready }) {
  const heroRef = useRef(null)
  const [titleIndex, setTitleIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })

  // Scroll animations (fade/move out when scrolling down)
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % TYPING_TITLES.length)
    }, 3500)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-[100svh] w-full relative overflow-hidden bg-[#050507] flex items-center justify-center px-4"
    >
      {/* LAYER 1: Background Image fades in once preloader merges into Hero */}
      <motion.div
        style={{
          y: bgY,
          WebkitMaskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0.1) 100%)',
          maskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0.1) 100%)'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <img
          src="/photos/front.png"
          alt="Presentation Background"
          className="w-full h-full object-cover object-center blur-[3px] brightness-[1.3] contrast-125"
        />
      </motion.div>

      {/* LAYER 2: Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/60 via-transparent to-[#050507]/60 z-[1]" />

      {/* LAYER 3: Exact viewport-centered Hero Title locked to Preloader DOM rects */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 w-full flex items-center justify-center"
      >
        <div className="relative inline-flex flex-col items-center">

          {/* Exact typography — Preloader measures these exact DOM elements */}
          <h1
            className="font-black text-center select-none whitespace-nowrap"
            style={{
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontSize: 'clamp(38px, 11vw, 148px)',
              lineHeight: 0.92,
              letterSpacing: '0px',
            }}
          >
            <span id="hero-line-1" className="block text-[#f5f5f5]">ANMOL</span>
            <span id="hero-line-2" className="block text-[#b8b8be]">
              <span id="hero-word-2">SRIVASTAVA</span>
              <span id="hero-dot" className="inline-block text-[#6366f1]">.</span>
            </span>
          </h1>

          {/* Subtitle & CTAs anchored BELOW the locked center headline (wrapper handles centering, motion.div handles y) */}
          <div className="absolute top-full mt-5 sm:mt-7 left-1/2 -translate-x-1/2 w-[min(92vw,760px)]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center w-full"
            >
              {/* Vertical Slide & Fade Title */}
              <div className="min-h-[2.25rem] mb-5 sm:mb-6 flex items-center justify-center font-mono text-xs sm:text-base md:text-lg text-zinc-300 overflow-hidden relative w-full px-2">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={titleIndex}
                    initial={{ y: 26, opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -26, opacity: 0, filter: 'blur(4px)' }}
                    transition={{
                      duration: 0.5,
                      type: 'spring',
                      stiffness: 250,
                      damping: 25
                    }}
                    className="font-semibold absolute text-center w-full leading-tight"
                  >
                    {TYPING_TITLES[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-4 items-center justify-center w-full">
                <a
                  href="#projects"
                  className="px-5 sm:px-7 py-2.5 sm:py-3.5 bg-zinc-100 text-zinc-950 font-bold font-mono text-[11px] sm:text-xs uppercase tracking-wider hover:bg-indigo-500 hover:text-white transition-colors flex items-center gap-2 rounded-sm shadow-md group whitespace-nowrap"
                >
                  <FaRocket className="text-xs" />
                  <span>View Projects</span>
                  <span className="group-hover:translate-x-1 transition-transform">-&gt;</span>
                </a>

                <a
                  href="#contributions"
                  className="px-5 sm:px-7 py-2.5 sm:py-3.5 bg-[#121215] border border-zinc-800 hover:border-zinc-600 text-zinc-200 font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-colors flex items-center gap-2 rounded-sm whitespace-nowrap"
                >
                  <FaGithub className="text-indigo-400 text-sm" />
                  <span>Contributions</span>
                </a>

                <a
                  href="#contact"
                  className="px-5 sm:px-6 py-2.5 sm:py-3.5 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-colors flex items-center gap-2 rounded-sm whitespace-nowrap"
                >
                  <FaEnvelope className="text-xs" />
                  <span>Contact</span>
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}

export default Hero
