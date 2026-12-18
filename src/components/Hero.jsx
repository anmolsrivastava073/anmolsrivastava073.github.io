import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaArrowRight,
  FaArrowDown,
  FaCodeCommit,
  FaLayerGroup,
  FaLocationDot,
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa6'
import { scrollToId } from '../utils/animations.jsx'

export default function Hero() {
  const [photoFocus, setPhotoFocus] = useState('stage') // 'stage' | 'portrait'

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] w-full pt-28 sm:pt-36 pb-20 px-6 sm:px-10 lg:px-16 overflow-hidden border-b border-white/[0.08]"
    >
      {/* Background Architectural Grid Lines */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-6 sm:left-10 lg:left-16 top-0 bottom-0 w-[1px] bg-white/[0.04]" />
        <div className="absolute right-6 sm:right-10 lg:right-16 top-0 bottom-0 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-white/[0.03]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col justify-between">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-wider text-[#86868b] uppercase border-b border-white/[0.08] pb-4 mb-10 sm:mb-14"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-white font-medium">Open to opportunities</span>
            <span className="text-white/20">/</span>
            <span>Jaipur, Rajasthan, India</span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-[#86868b]">
            <span>CS Undergrad (2025–2029)</span>
            <span className="text-white/20">/</span>
            <span>Manipal University Jaipur</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#2997ff]">Index: 2026.01</span>
          </div>
        </motion.div>

        {/* Asymmetric Typography & Narrative Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Main Giant Typographic Name */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-[#2997ff] mb-2">
                Software Engineering &amp; Modern Systems
              </div>
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.25rem] font-black tracking-tighter leading-[0.92] text-white">
                ANMOL
                <br />
                <span className="text-[#8e8e93] hover:text-white transition-colors duration-300">
                  SRIVASTAVA
                </span>
                <span className="text-[#2997ff]">.</span>
              </h1>
            </motion.div>
          </div>

          {/* Offset Editorial Thesis Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:pb-3 space-y-4"
          >
            <p className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
              Second-year Computer Science student at{' '}
              <strong className="text-white font-semibold">Manipal University Jaipur</strong>.
              I build reliable software with clean architecture and scalable code — focused on{' '}
              <span className="text-white font-medium">Java &amp; Spring Boot</span> for backend systems and{' '}
              <span className="text-[#2997ff] font-medium">React &amp; TypeScript</span> for responsive client interfaces.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('projects')
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs font-semibold tracking-tight transition-all hover:bg-[#f5f5f7] hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
              >
                <span>Selected Works</span>
                <FaArrowRight className="text-[10px]" />
              </a>

              <a
                href="#contributions"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('contributions')
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-mono text-[#86868b] transition-all hover:border-white/[0.25] hover:text-white cursor-pointer"
              >
                <FaCodeCommit className="text-[10px] text-[#2997ff]" />
                <span>2,337 Commits</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Visual Architectural Installation Spread */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Main Stage Presentation Photo (Large Weight) */}
          <div
            className={`relative lg:col-span-8 rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0c0c0e] group transition-all duration-500 min-h-[300px] sm:min-h-[400px] cursor-pointer ${
              photoFocus === 'stage' ? 'ring-1 ring-[#2997ff]/40 shadow-2xl' : 'opacity-85'
            }`}
            onClick={() => setPhotoFocus('stage')}
          >
            <img
              src="/photos/front.png"
              alt="Anmol Srivastava Keynote Speaker on Stage"
              className="h-full w-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 filter brightness-[0.92] contrast-[1.05]"
            />
            {/* Editorial overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-black/60 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#2997ff]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2997ff] animate-pulse" />
                  Keynote Stage · Tech Presentation
                </span>
                <span className="font-mono text-[10px] text-white/60 tracking-widest hidden sm:inline">
                  FIG 01.1
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Addressing Technical Audiences
                </h3>
                <p className="mt-1 font-mono text-xs text-[#86868b]">
                  Presenting architecture and engineering patterns to developers and students.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Studio Portrait & Technical Specs Column (Asymmetric Counterweight) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            {/* Studio Portrait Card */}
            <div
              className={`relative rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0c0c0e] group transition-all duration-500 h-[220px] sm:h-[240px] cursor-pointer ${
                photoFocus === 'portrait' ? 'ring-1 ring-[#2997ff]/40 shadow-2xl' : 'opacity-85'
              }`}
              onClick={() => setPhotoFocus('portrait')}
            >
              <img
                src="/photos/anmol.jpeg"
                alt="Anmol Srivastava Studio Portrait"
                className="h-full w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent p-5 flex flex-col justify-end">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2997ff]">
                  FIG 01.2 · Profile
                </div>
                <div className="text-sm font-semibold text-white">Anmol Srivastava</div>
                <div className="text-[11px] font-mono text-[#86868b]">Engineering &amp; Systems</div>
              </div>
            </div>

            {/* Structured Telemetry Factsheet */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#0c0c0e]/80 p-5 backdrop-blur-xl flex flex-col justify-between flex-1">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#86868b] border-b border-white/[0.08] pb-2.5">
                Quick Telemetry Spec
              </div>

              <div className="grid grid-cols-2 gap-4 py-3">
                <div>
                  <div className="text-2xl font-bold font-mono tracking-tight text-white">
                    2,337<span className="text-[#2997ff] text-base">+</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#86868b]">GitHub Commits</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono tracking-tight text-white">
                    04<span className="text-[#2997ff] text-base"> platforms</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#86868b]">Shipped to Web</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono tracking-tight text-white">
                    09<span className="text-[#2997ff] text-base"> verified</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#86868b]">Certifications</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono tracking-tight text-white">
                    2029<span className="text-[#2997ff] text-base"> class</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#86868b]">B.Tech CSE @ MUJ</div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] text-[#86868b]">Stack Core</span>
                <span className="font-mono text-[10px] text-white">Java · React · Spring Boot</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
