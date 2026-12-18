export default function AnmolLogo({ size = 'md' }) {
  const boxSize =
    size === 'sm'
      ? 'h-8 w-8 text-xs rounded-xl'
      : size === 'lg'
      ? 'h-11 w-11 text-base rounded-2xl'
      : 'h-9 w-9 text-sm rounded-xl'

  return (
    <span
      className={`inline-flex select-none items-center justify-center border border-white/[0.12] bg-[#161617]/90 font-sans font-bold text-white tracking-tight leading-none transition-all duration-300 hover:scale-105 hover:border-white/[0.25] shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.15)] ${boxSize}`}
      aria-label="Anmol Srivastava logo"
    >
      <span>
        As<span className="text-[#2997ff] font-black">.</span>
      </span>
    </span>
  )
}
