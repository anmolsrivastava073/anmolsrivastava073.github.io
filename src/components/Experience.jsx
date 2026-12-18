import { motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaLocationDot } from 'react-icons/fa6'
import { experience, education } from '../data/portfolioData'
import { ScrollReveal } from '../utils/animations.jsx'

export default function Experience() {
  return (
    <section id="experience" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              03 / Visual History &amp; Experience
            </span>
            <span className="font-mono text-xs text-[#86868b]">
              Timeline &middot; Leadership &middot; Academics
            </span>
          </div>

          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Leadership, open source programs, and academic foundation.
            </h2>
          </div>

          {/* Structured Visual History Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Leadership & Experience Column */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-b border-white/[0.1] pb-3 mb-8">
                <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
                  Technical Leadership &amp; Open Source
                </span>
                <span className="font-mono text-[11px] text-[#86868b]">3 Roles</span>
              </div>

              <div className="relative border-l border-white/[0.12] ml-4 pl-6 sm:pl-8 space-y-12">
                {experience.map((item, idx) => (
                  <div key={item.title} className="relative group">
                    {/* Active/History Dot */}
                    <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#060608] border-2 border-[#2997ff]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2997ff]" />
                    </div>

                    <div className="flex items-start gap-4">
                      {/* Organization Mark */}
                      <div className="h-12 w-12 shrink-0 rounded-xl border border-white/[0.12] bg-[#121214] p-2 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#2997ff] transition-colors">
                            {item.title}
                          </h3>
                          <span className="font-mono text-xs text-[#86868b]">
                            {item.desc}
                          </span>
                        </div>

                        {/* Hierarchy: role -> organization -> period */}
                        <div className="mt-1 font-mono text-xs text-[#2997ff] font-medium">
                          {item.role}
                        </div>

                        {/* Nested Sub-roles if available (e.g. AWS SBG promotion) */}
                        {item.roles && item.roles.length > 1 && (
                          <div className="mt-4 pt-3 border-t border-white/[0.06] space-y-2">
                            {item.roles.map((r) => (
                              <div
                                key={r.role}
                                className="flex items-center justify-between text-xs font-mono"
                              >
                                <span className={r.active ? 'text-white font-medium' : 'text-[#86868b]'}>
                                  {r.role}
                                </span>
                                <span className="text-[#6e6e73] text-[11px]">{r.desc}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Foundation Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/[0.1] pb-3 mb-8">
                <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
                  Academic Foundation
                </span>
                <span className="font-mono text-[11px] text-[#86868b]">2 Institutions</span>
              </div>

              <div className="space-y-8">
                {education.map((edu) => (
                  <div
                    key={edu.title}
                    className="p-6 rounded-2xl border border-white/[0.08] bg-[#0c0c0e]/60 transition-colors hover:border-white/[0.18]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 shrink-0 rounded-xl border border-white/[0.12] bg-[#121214] p-2 flex items-center justify-center">
                        <img
                          src={edu.image}
                          alt={edu.title}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#86868b] mb-1">
                          <FaLocationDot className="text-[10px] text-[#2997ff]" />
                          <span>{edu.location}</span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {edu.title}
                        </h3>

                        <p className="mt-1 text-xs text-[#a1a1a6] leading-relaxed">
                          {edu.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
