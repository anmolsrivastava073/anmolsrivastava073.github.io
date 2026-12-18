import { motion } from 'framer-motion'
import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaArrowRight,
  FaCheck,
  FaRocket,
} from 'react-icons/fa6'
import { projects } from '../data/portfolioData'
import { ScrollReveal } from '../utils/animations.jsx'

export default function Projects() {
  const flagship = projects[0] // Jan-Adhikar
  const uninav = projects[1]   // Manipal UniNav
  const veritas = projects[2]  // Veritas
  const verdian = projects[3]  // Verdian

  return (
    <section id="projects" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              05 / Selected Works &amp; Architecture
            </span>
            <span className="font-mono text-xs text-[#86868b]">
              4 Production Platforms Shipped
            </span>
          </div>

          <div className="max-w-3xl mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Production web applications, civic software tools, and full-stack platforms.
            </h2>
          </div>

          {/* ASYMMETRIC PROJECT COMPOSITION */}
          <div className="space-y-16 sm:space-y-24">
            {/* ============================================================== */}
            {/* FLAGSHIP PROJECT 01: JAN-ADHIKAR (HEAVYWEIGHT CENTERPIECE)   */}
            {/* ============================================================== */}
            <div className="group rounded-3xl border border-white/[0.12] bg-[#0c0c0e] p-6 sm:p-10 lg:p-12 transition-all duration-500 hover:border-white/[0.25] shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left: Narrative & Metadata */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-[#2997ff]/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#2997ff]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2997ff] animate-pulse" />
                      Flagship Platform · 01
                    </span>
                    <span className="font-mono text-xs text-[#86868b]">Civic Tech &amp; Legal</span>
                  </div>

                  <div>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white group-hover:text-[#2997ff] transition-colors">
                      {flagship.title}
                    </h3>
                    <p className="mt-4 text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
                      {flagship.desc}
                    </p>
                  </div>

                  {/* Deep Technical Pillars */}
                  <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                    <div className="flex items-start gap-2.5 text-xs text-[#86868b]">
                      <FaCheck className="text-[#2997ff] text-[10px] mt-0.5 shrink-0" />
                      <span>Autonomous statutory grievance assistance and RTI filing for Indian citizens.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-[#86868b]">
                      <FaCheck className="text-[#2997ff] text-[10px] mt-0.5 shrink-0" />
                      <span>Built with high-efficiency Python backend pipelines and responsive React client.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-[#86868b]">
                      <FaCheck className="text-[#2997ff] text-[10px] mt-0.5 shrink-0" />
                      <span>Interactive legal terminology explanation and verified drafting templates.</span>
                    </div>
                  </div>

                  {/* Stack Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {flagship.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-xs text-[#d1d1d6] border border-white/[0.1] bg-white/[0.04] px-3 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Direct Action Hub */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={flagship.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs font-semibold tracking-tight transition-all hover:bg-[#f5f5f7] hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
                    >
                      <span>Open Live Production</span>
                      <FaArrowUpRightFromSquare className="text-[10px]" />
                    </a>

                    <a
                      href={flagship.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-mono text-[#86868b] transition-all hover:border-white/[0.25] hover:text-white cursor-pointer"
                    >
                      <FaGithub className="text-xs" />
                      <span>Source Repository</span>
                    </a>
                  </div>
                </div>

                {/* Right: Immersive Full-Bleed Preview */}
                <div className="lg:col-span-7">
                  <a
                    href={flagship.link}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative overflow-hidden rounded-2xl border border-white/[0.1] bg-black group-hover:border-[#2997ff]/40 transition-colors cursor-pointer"
                  >
                    <img
                      src={flagship.image}
                      alt={flagship.title}
                      className="w-full h-auto object-cover object-top group-hover:scale-[1.02] transition-transform duration-700 filter brightness-[0.95] contrast-[1.05]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="font-mono text-xs text-white flex items-center gap-2">
                        <span>jan-adhikar.vercel.app</span>
                        <FaArrowUpRightFromSquare className="text-[10px] text-[#2997ff]" />
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* ============================================================== */}
            {/* ASYMMETRIC PAIR: PROJECT 02 & PROJECT 03                       */}
            {/* ============================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* PROJECT 02: MANIPAL UNINAV (lg:col-span-7) */}
              <div className="lg:col-span-7 rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-6 sm:p-8 flex flex-col justify-between group hover:border-white/[0.2] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs text-[#2997ff] font-semibold">
                      02 / CAMPUS NAVIGATION
                    </span>
                    <span className="font-mono text-[11px] text-[#86868b]">Manipal University Jaipur</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#2997ff] transition-colors">
                    {uninav.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#a1a1a6] leading-relaxed">
                    {uninav.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 my-4">
                    {uninav.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] text-[#d1d1d6] border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <a
                    href={uninav.link}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative overflow-hidden rounded-xl border border-white/[0.08] bg-black mb-4 cursor-pointer"
                  >
                    <img
                      src={uninav.image}
                      alt={uninav.title}
                      className="w-full h-56 sm:h-72 object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </a>

                  <div className="flex items-center gap-3">
                    <a
                      href={uninav.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold tracking-tight hover:bg-[#f5f5f7] transition-all"
                    >
                      <span>Explore UniNav</span>
                      <FaArrowUpRightFromSquare className="text-[10px]" />
                    </a>
                    <a
                      href={uninav.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-[#86868b] hover:text-white transition-all"
                    >
                      <FaGithub className="text-xs" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* PROJECT 03: VERITAS (lg:col-span-5) */}
              <div className="lg:col-span-5 rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-6 sm:p-8 flex flex-col justify-between group hover:border-white/[0.2] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs text-[#2997ff] font-semibold">
                      03 / CLINICAL AI TRIAGE
                    </span>
                    <span className="font-mono text-[11px] text-[#86868b]">Healthcare</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#2997ff] transition-colors">
                    {veritas.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#a1a1a6] leading-relaxed">
                    {veritas.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 my-4">
                    {veritas.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] text-[#d1d1d6] border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <a
                    href={veritas.link}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative overflow-hidden rounded-xl border border-white/[0.08] bg-black mb-4 cursor-pointer"
                  >
                    <img
                      src={veritas.image}
                      alt={veritas.title}
                      className="w-full h-56 sm:h-72 object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </a>

                  <div className="flex items-center gap-3">
                    <a
                      href={veritas.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold tracking-tight hover:bg-[#f5f5f7] transition-all"
                    >
                      <span>Launch Veritas</span>
                      <FaArrowUpRightFromSquare className="text-[10px]" />
                    </a>
                    <a
                      href={veritas.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-[#86868b] hover:text-white transition-all"
                    >
                      <FaGithub className="text-xs" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================== */}
            {/* PROJECT 04: VERDIAN (EDITORIAL HORIZONTAL BAND)               */}
            {/* ============================================================== */}
            <div className="rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-6 sm:p-8 lg:p-10 group hover:border-white/[0.2] transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <a
                    href={verdian.link}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative overflow-hidden rounded-2xl border border-white/[0.08] bg-black cursor-pointer"
                  >
                    <img
                      src={verdian.image}
                      alt={verdian.title}
                      className="w-full h-64 sm:h-80 object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </a>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#2997ff] font-semibold">
                      04 / SUSTAINABILITY &amp; RESOURCE MONITORING
                    </span>
                    <span className="font-mono text-[11px] text-[#86868b]">Dashboard</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#2997ff] transition-colors">
                    {verdian.title}
                  </h3>

                  <p className="text-sm text-[#a1a1a6] leading-relaxed">
                    {verdian.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {verdian.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-xs text-[#d1d1d6] border border-white/[0.08] bg-white/[0.03] px-3 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 flex items-center gap-3">
                    <a
                      href={verdian.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold tracking-tight hover:bg-[#f5f5f7] transition-all"
                    >
                      <span>Open Verdian</span>
                      <FaArrowUpRightFromSquare className="text-[10px]" />
                    </a>
                    <a
                      href={verdian.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-mono text-[#86868b] hover:text-white transition-all"
                    >
                      <FaGithub className="text-xs" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
