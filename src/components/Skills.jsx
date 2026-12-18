import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaMagnifyingGlass } from 'react-icons/fa6'
import { skills } from '../data/portfolioData'
import { ScrollReveal } from '../utils/animations.jsx'

const SKILL_USAGE = {
  Java: 'Core backend development, Spring Boot microservices, data structures and algorithms.',
  JavaScript: 'Full-stack application development, asynchronous web runtime, DOM architectures.',
  TypeScript: 'Strictly typed React clients, interface definitions, compiler-assisted safety.',
  'C++': 'Foundational systems programming, object-oriented concepts, algorithm optimization.',
  Python: 'Civic document automation, Flask web services, backend data pipelines.',
  SQL: 'Relational database querying, multi-table joins, indexing, and schema design.',
  React: 'Reactive component architectures, custom hooks, state coordination (Jan-Adhikar, UniNav, Veritas, Verdian).',
  HTML5: 'Semantic markup standards, accessibility structures, canvas and modern APIs.',
  CSS3: 'Modern CSS Grid, Flexbox layouts, responsive design, fluid typography.',
  'Tailwind CSS': 'Utility-first layout engineering, design systems, and tokenized styling.',
  'Framer Motion': 'Fluid interaction physics, layout animations, and gesture feedback.',
  'Spring Boot': 'Enterprise-grade REST APIs, dependency injection, service layers, and transactional endpoints.',
  'Node.js': 'Server-side JavaScript runtimes, API microservices, package workflows.',
  Flask: 'Lightweight Python web services, quick API prototyping, and AI integration.',
  MySQL: 'Relational database management, relational integrity, foreign key relations, optimization.',
  Firebase: 'Real-time database sync, cloud authentication, and serverless events.',
  'REST APIs': 'Stateless HTTP architectures, standard JSON contracts, client-server decoupling.',
  'Git/GitHub': 'Distributed version control, branch management, collaborative pull requests, 2,337+ commits.',
  Render: 'Cloud web service deployments, continuous integration, backend hosting.',
  'VS Code': 'Primary development environment for frontend and modern web engineering.',
  'IntelliJ IDEA': 'Primary IDE for Java enterprise development, Spring Boot debugging, and profiling.',
  'Google Cloud': 'Cloud infrastructure, developer tooling, and cloud deployment pipelines.',
  Vercel: 'Production edge deployments, automated Git-integrated staging, CDN delivery.',
  'LLM APIs': 'Large language model inference pipelines, prompt engineering, and conversational integration.',
}

export default function Skills() {
  const [activeHover, setActiveHover] = useState(null)
  const [search, setSearch] = useState('')

  const allItems = useMemo(() => {
    return skills.flatMap((cat) =>
      cat.items.map((item) => ({
        name: item,
        category: cat.category,
      }))
    )
  }, [])

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return allItems
    return allItems.filter((i) => i.name.toLowerCase().includes(q))
  }, [search, allItems])

  return (
    <section id="skills" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              04 / Capabilities &amp; Technical Map
            </span>
            <span className="font-mono text-xs text-[#86868b]">
              Languages &middot; Frameworks &middot; Cloud
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                A disciplined technical matrix across full-stack systems.
              </h2>
              <p className="mt-3 text-base text-[#86868b] leading-relaxed">
                Technologies applied in real production builds, open source repositories, and campus platforms.
              </p>
            </div>

            {/* Quick Search Filter */}
            <div className="relative min-w-[240px]">
              <FaMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#86868b]" />
              <input
                type="text"
                placeholder="Filter capabilities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-white/[0.1] bg-white/[0.04] py-2 pl-9 pr-4 font-mono text-xs text-white placeholder-[#6e6e73] outline-none transition-all focus:border-[#2997ff] focus:bg-black/60"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#86868b] hover:text-white"
                >
                  CLEAR
                </button>
              )}
            </div>
          </div>

          {/* Categorized Typography Lanes */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {skills.map((cat, idx) => {
              const catItems = cat.items.filter((item) =>
                search ? item.toLowerCase().includes(search.trim().toLowerCase()) : true
              )
              if (search && catItems.length === 0) return null

              return (
                <div
                  key={cat.category}
                  className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start group"
                >
                  {/* Category Index & Label */}
                  <div className="lg:col-span-3 flex lg:flex-col justify-between items-baseline lg:items-start gap-2">
                    <span className="font-mono text-xs text-[#2997ff] font-semibold">
                      0{idx + 1} / {cat.category.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] text-[#86868b]">
                      {cat.items.length} Technologies
                    </span>
                  </div>

                  {/* Flowing Typography System */}
                  <div className="lg:col-span-9 flex flex-wrap gap-2.5 sm:gap-3">
                    {catItems.map((tech) => {
                      const isHovered = activeHover === tech
                      return (
                        <div
                          key={tech}
                          onMouseEnter={() => setActiveHover(tech)}
                          onMouseLeave={() => setActiveHover(null)}
                          className={`relative rounded-xl sm:rounded-2xl border px-4 py-2.5 sm:px-5 sm:py-3 transition-all duration-200 cursor-default ${
                            isHovered
                              ? 'border-[#2997ff] bg-[#2997ff]/[0.08] text-white shadow-lg'
                              : 'border-white/[0.08] bg-white/[0.02] text-[#d1d1d6] hover:border-white/[0.2] hover:text-white'
                          }`}
                        >
                          <span className="text-base sm:text-lg font-semibold tracking-tight">
                            {tech}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Active Skill Telemetry / Context Banner */}
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0c0c0e]/80 p-5 sm:p-6 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#2997ff]">
                Engineering Context &middot; {activeHover || 'Hover or touch any skill above'}
              </span>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">
                {activeHover
                  ? SKILL_USAGE[activeHover] || 'Applied in production architectures.'
                  : 'Every skill listed represents actual hours of architecture, debugging, and production code — no fake percentages or superficial badges.'}
              </p>
            </div>
            <div className="font-mono text-xs text-[#86868b] shrink-0">
              Total Stack: 25 Technologies
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
