import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ParticlePortrait from './ParticlePortrait.jsx'
import { AUTHENTIC_TAGS, DOSSIER_ITEMS } from '../data/universeData'
import { Reveal } from '../utils/animations.jsx'

const QUOTE =
  'I got into programming because I liked the idea of building things from nothing — and I haven’t stopped since.'
const WORDS = QUOTE.split(' ')

function ScrollWord({ word, index, total, progress }) {
  const start = (index / total) * 0.72
  const end = start + 0.14
  const opacity = useTransform(progress, [start, end], [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] text-bone will-change-[opacity]">
      {word}
    </motion.span>
  )
}

const ARCH_STEPS = [
  { code: '01', title: 'Idea', sub: 'Civic, Campus & AI' },
  { code: '02', title: 'Java & Spring', sub: 'Backend & APIs' },
  { code: '03', title: 'MySQL & Python', sub: 'Data & Pipelines' },
  { code: '04', title: 'React & TS', sub: 'Client Interfaces' },
  { code: '05', title: 'Live Web', sub: '04 Platforms' },
]

export default function Manifesto() {
  const quoteRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: ['start 0.85', 'end 0.45'],
  })

  const flowRef = useRef(null)
  const { scrollYProgress: flowProgress } = useScroll({
    target: flowRef,
    offset: ['start 0.85', 'end 0.5'],
  })
  const lineScale = useTransform(flowProgress, [0, 1], [0, 1])

  return (
    <section id="about" className="relative w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-14 border-t border-hair bg-[#050505]">
      <div className="mx-auto max-w-[1440px]">
        {/* ACT II-A: Word-by-Word Scroll Illumination Manifesto */}
        <div ref={quoteRef} className="max-w-5xl pb-20 sm:pb-24">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim mb-6">
            About &amp; Philosophy
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,4.35rem)] font-medium tracking-tighter leading-[1.09]">
            {WORDS.map((w, i) => (
              <ScrollWord
                key={`${w}-${i}`}
                word={w}
                index={i}
                total={WORDS.length}
                progress={scrollYProgress}
              />
            ))}
          </h2>
        </div>

        {/* ACT II-B: Self-Drawing Engineering Architecture Whiteboard Strip */}
        <div ref={flowRef} className="relative pb-20 sm:pb-28">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-dim mb-8">
            <span>How I Build</span>
            <span className="hidden sm:inline">Scroll-linked system pipeline</span>
          </div>

          <div className="relative">
            {/* Background hairline */}
            <div className="hidden md:block absolute top-[21px] left-0 right-0 h-px bg-hair" />
            {/* Self-drawing illuminated progress hairline */}
            <motion.div
              style={{ scaleX: lineScale }}
              className="hidden md:block absolute top-[21px] left-0 right-0 h-px origin-left bg-bone"
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {ARCH_STEPS.map((s) => (
                <div key={s.code} className="relative pt-1 md:pt-9">
                  <span className="hidden md:block absolute top-[17px] left-0 h-[9px] w-[9px] rounded-full border border-bone bg-[#050505]" />
                  <div className="font-mono text-[10px] text-dim tabular-nums">{s.code}</div>
                  <div className="mt-1 font-display text-lg font-medium tracking-tight text-bone">
                    {s.title}
                  </div>
                  <div className="mt-0.5 text-xs text-silver">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ACT II-C: Dedicated Particle Portrait (anmol.jpeg ONLY here) + Bio + Focus Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-10 border-t border-hair">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <ParticlePortrait />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8 space-y-12">
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-silver max-w-2xl">
              <p>
                Hey, I&rsquo;m <span className="text-bone font-medium">Anmol</span> &mdash; a second-year Computer Science student at{' '}
                <span className="text-bone font-medium underline decoration-white/25 underline-offset-4">
                  Manipal University Jaipur
                </span>
                .
              </p>
              <p>
                I mostly work with <span className="text-bone">Java</span> on the backend and{' '}
                <span className="text-bone">React</span> on the frontend. When I&rsquo;m not building apps, I&rsquo;m probably reading about AI, contributing to open source, or debugging something that &ldquo;should&rsquo;ve worked&rdquo; three hours ago.
              </p>
              <p>
                Outside of coding, I follow tech news a bit too closely, and enjoy a good conversation about where software is headed.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {AUTHENTIC_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="border border-hair bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-silver"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="divide-y divide-hair border-y border-hair">
              {DOSSIER_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 font-mono text-[11px]">
                    <span className="text-dim mr-2.5 tabular-nums">{item.index}</span>
                    <span className="uppercase tracking-wider text-silver">{item.label}</span>
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base sm:text-lg font-medium text-bone">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[10px] text-dim">{item.meta}</span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-silver leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
