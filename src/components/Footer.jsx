import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { scrollToId } from '../utils/animations.jsx'
import AnmolLogo from './AnmolLogo.jsx'

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] py-14 sm:py-16 text-xs text-[#86868b] bg-[#060608]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[11px]">
          <AnmolLogo size="sm" />
          <span className="font-semibold text-white">Anmol Srivastava</span>
          <span className="opacity-40">/</span>
          <span>B.Tech CSE @ Manipal University Jaipur</span>
          <span className="opacity-40">/</span>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/anmolsrivastava073"
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#86868b] transition-all hover:border-white/[0.25] hover:text-white"
            title="GitHub"
          >
            <FaGithub className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://linkedin.com/in/anmol-srivastava-46430727a"
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#86868b] transition-all hover:border-white/[0.25] hover:text-[#2997ff]"
            title="LinkedIn"
          >
            <FaLinkedin className="h-3.5 w-3.5" />
          </a>
          <a
            href="mailto:anmolsrivastava073@gmail.com"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#86868b] transition-all hover:border-white/[0.25] hover:text-white"
            title="Email"
          >
            <FaEnvelope className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => scrollToId('hero')}
            className="flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-white hover:bg-white/[0.08] transition-all cursor-pointer ml-2"
          >
            <span>Top</span>
            <FaArrowUp className="text-[10px]" />
          </button>
        </div>
      </div>
    </footer>
  )
}
