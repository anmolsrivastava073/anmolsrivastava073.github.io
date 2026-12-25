import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

// Single minimal scroll-linked paper plane indicator along the right edge
function PaperPlaneTrail() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  })

  const planeY = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
  const trailScale = useTransform(smoothProgress, [0, 1], [0, 1])

  return (
    <div
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 h-40 w-5 pointer-events-none z-30 hidden lg:flex justify-center"
      aria-hidden="true"
    >
      <div className="relative h-full w-px bg-zinc-800/80">
        <motion.div
          style={{ scaleY: trailScale, transformOrigin: 'top' }}
          className="absolute inset-0 w-px bg-indigo-500"
        />
        <motion.div
          style={{ top: planeY }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <svg
            width="16"
            height="16"
            viewBox="-12 -12 24 24"
            fill="none"
            className="rotate-90"
          >
            <path
              d="M 9 0 L -7 -5 L -3.5 0 L -7 5 Z"
              fill="#fafafa"
              stroke="#050507"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M 9 0 L -3.5 0"
              stroke="#6366f1"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  )
}

export default PaperPlaneTrail
