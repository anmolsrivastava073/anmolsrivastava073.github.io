import { FaArrowLeft, FaGithub } from 'react-icons/fa6'

function NotFound() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/404'

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col items-center justify-between font-sans antialiased">
      <main className="flex-1 flex flex-col justify-center items-center w-full max-w-[720px] px-6 py-14 text-center">
        <div className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
          Error 404
        </div>

        <svg
          className="w-full h-auto my-2 fill-none stroke-[#fafafa]"
          style={{ strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }}
          viewBox="0 0 640 290"
          role="img"
          aria-label="Hand-drawn 404. The zero is a coil of thread, with a paper plane flying away from it."
        >
          <path d="M150 62 C120 105 92 140 66 176 C105 173 140 175 188 170 M151 64 C149 115 153 170 148 232" />
          <path className="stroke-zinc-400" style={{ strokeWidth: 1.5 }} d="M157 70 C128 110 103 143 79 170 M157 90 C158 140 155 190 156 226" />
          <path d="M318 72 C262 70 232 120 238 160 C244 214 300 240 344 224 C398 204 410 128 374 92 C340 58 270 82 256 134 C242 190 300 226 346 200 C396 172 378 96 322 94 C276 92 262 150 286 180 C314 214 372 178 362 136 C352 98 296 110 298 148 C300 182 348 174 340 144 C334 124 310 136 318 152" />
          <path d="M522 66 C494 104 466 142 440 178 C482 172 522 176 566 171 M524 64 C527 120 520 176 524 234" />
          <path className="stroke-zinc-400" style={{ strokeWidth: 1.5 }} d="M530 74 C502 112 476 146 454 173 M532 92 C530 140 533 190 530 228" />
          <path className="stroke-indigo-500" style={{ strokeWidth: 1.5 }} d="M318 152 C330 200 360 268 420 262 C470 256 452 218 430 236 C410 256 480 284 560 258" />
          <path className="stroke-indigo-500" d="M568 256 L622 230 L594 278 L586 262 Z M586 262 L622 230" />
          <path className="stroke-zinc-400" style={{ strokeWidth: 1.5 }} d="M56 246 l40 -2 M108 245 l72 1 M462 248 l38 -1 M512 246 l56 2" />
          <text
            x="392"
            y="36"
            transform="rotate(-4 392 36)"
            className="fill-zinc-400 stroke-none"
            style={{ fontFamily: "'Caveat', cursive", fontSize: 22, fontWeight: 500 }}
          >
            the page went that way
          </text>
          <path className="stroke-zinc-400" style={{ strokeWidth: 1.5 }} d="M590 40 C625 70 628 150 608 214 M598 203 L608 216 L618 201" />
        </svg>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[1.05] mb-4">
          This page wandered off<span className="text-indigo-500">.</span>
        </h1>

        <p className="font-mono text-[13px] leading-relaxed text-zinc-400">
          Nothing lives at <span className="text-zinc-100 break-all">{path}</span>.
          <br />
          It may have moved, or it never existed. I&apos;m not ruling out a typo.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider bg-zinc-100 text-zinc-950 font-bold px-5 py-3 rounded-sm hover:bg-indigo-500 hover:text-white transition-colors"
          >
            <FaArrowLeft className="text-[11px]" />
            <span>Back to home</span>
          </a>
          <a
            href="https://github.com/anmolsrivastava073"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider bg-[#121215] border border-zinc-800 hover:border-zinc-600 text-zinc-100 px-5 py-3 rounded-sm transition-colors"
          >
            <FaGithub className="text-sm" />
            <span>Visit my GitHub</span>
          </a>
        </div>
      </main>

      <footer className="w-full border-t border-zinc-800 bg-[#050507] py-7 px-6 text-center font-mono text-xs text-zinc-500">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2" />
        <b className="text-zinc-200">Anmol Srivastava</b> &nbsp;|&nbsp; &copy; {new Date().getFullYear()}
      </footer>
    </div>
  )
}

export default NotFound
