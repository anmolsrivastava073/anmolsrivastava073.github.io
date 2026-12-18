import { motion } from 'framer-motion'
import { FaGraduationCap, FaLayerGroup, FaUsers, FaCodeBranch, FaCheck } from 'react-icons/fa6'
import { ScrollReveal } from '../utils/animations.jsx'

const DOSSIER_ITEMS = [
  {
    index: '01',
    label: 'Academic Foundation',
    title: 'B.Tech in Computer Science Engineering',
    meta: 'Manipal University Jaipur · Class of 2029',
    desc: 'Focusing on data structures, algorithmic design, systems architecture, and database engineering.',
  },
  {
    index: '02',
    label: 'Backend & Systems',
    title: 'Java & Spring Boot Architecture',
    meta: 'Enterprise backend services & REST APIs',
    desc: 'Building resilient server-side architectures with MySQL relational schemas, transactional integrity, and scalable endpoints.',
  },
  {
    index: '03',
    label: 'Frontend Engineering',
    title: 'React & Modern Web Standards',
    meta: 'TypeScript, Tailwind CSS & Framer Motion',
    desc: 'Creating high-fidelity, responsive client interfaces with meticulous attention to typography, state management, and user interaction.',
  },
  {
    index: '04',
    label: 'Community Leadership',
    title: 'GDG MUJ Core Team & AWS SBG Senior Tech',
    meta: 'Developer communities & campus initiatives',
    desc: 'Mentoring peers, co-organizing technical sessions, and architecting community platforms.',
  },
  {
    index: '05',
    label: 'Open Source',
    title: 'GirlScript Summer of Code 2026 Contributor',
    meta: 'Public repositories & collaborative shipping',
    desc: 'Contributing bugfixes, features, and pull requests to open developer tooling on GitHub.',
  },
]

const AUTHENTIC_TAGS = [
  'Java',
  'React',
  'Spring Boot',
  'MySQL',
  'Open Source',
  'AI tools',
  'TypeScript',
  'REST APIs',
]

export default function About() {
  return (
    <section id="about" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Editorial Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              02 / Profile &amp; Statement
            </span>
            <span className="font-mono text-xs text-[#86868b]">
              Identity &middot; Background &middot; Focus
            </span>
          </div>

          {/* Large Editorial Statement Headline */}
          <div className="max-w-5xl mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              &ldquo;I got into programming because I liked the idea of building things from nothing — and I haven&rsquo;t stopped since.&rdquo;
            </h2>
          </div>

          {/* Asymmetric 2-Column Editorial Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Personal Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-xs uppercase tracking-widest text-[#86868b]">
                Personal Narrative
              </div>

              <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#a1a1a6]">
                <p>
                  Hey, I&rsquo;m <span className="text-white font-semibold">Anmol</span> &mdash; a second-year Computer Science student at{' '}
                  <span className="text-white font-semibold underline decoration-white/20 underline-offset-4">
                    Manipal University Jaipur
                  </span>
                  .
                </p>

                <p>
                  I mostly work with <span className="text-white font-medium">Java</span> on the backend and{' '}
                  <span className="text-[#2997ff] font-medium">React</span> on the frontend. When I&rsquo;m not building apps, I&rsquo;m probably reading about AI, contributing to open source, or debugging something that &ldquo;should&rsquo;ve worked&rdquo; three hours ago.
                </p>

                <p>
                  Outside of coding, I follow tech news a bit too closely, and enjoy a good conversation about where software is headed.
                </p>
              </div>

              {/* Monospace Tag Flow */}
              <div className="pt-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#86868b] mb-3">
                  Core Technologies
                </div>
                <div className="flex flex-wrap gap-2">
                  {AUTHENTIC_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-[#d1d1d6] border border-white/[0.1] bg-white/[0.03] px-3 py-1 rounded-full hover:border-[#2997ff]/50 hover:text-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Note */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center gap-3">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
                <span className="font-mono text-xs text-[#86868b]">
                  Available for engineering roles &amp; technical collaborations
                </span>
              </div>
            </div>

            {/* Right Column: Editorial Dossier Table (No boxy cards!) */}
            <div className="lg:col-span-7 space-y-0 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {DOSSIER_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="py-6 group transition-colors hover:bg-white/[0.015]"
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1">
                    <span className="font-mono text-xs font-semibold text-[#2997ff]">
                      {item.index} / {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#86868b] text-right">
                      {item.meta}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#2997ff] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-[#86868b] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
