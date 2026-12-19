import { useState } from 'react'
import { motion } from 'framer-motion'

function Certificates() {
  const [showAll, setShowAll] = useState(false)

  const certs = [
    '/photos/ibmjava.png',
    '/photos/googleaicert.png',
    '/photos/npteljava.png',
    '/photos/npteldsa.png',
    '/photos/jscert.png',
    '/photos/genai.png',
    '/photos/sqlcert.png',
    '/photos/pythoncert.png',
    '/photos/javacert.png',
    '/photos/jvcert.png',
    '/photos/jvoops.png',
  ]

  const renderCard = (cert, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card overflow-hidden group p-3 flex items-center justify-center cursor-pointer"
    >
      <div className="relative w-full h-56 overflow-hidden rounded-2xl bg-white">
        <img
          src={cert}
          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
          alt={`Certificate ${index + 1}`}
        />
        <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
      </div>
    </motion.div>
  )

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-textMain mb-4">Certifications</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      </div>

      {showAll ? (
        <div key="grid" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map(renderCard)}
        </div>
      ) : (
        <div key="slider" className="overflow-hidden py-2 [container-type:inline-size]">
          <motion.div
            className="flex w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: certs.length * 4, ease: 'linear', repeat: Infinity }}
          >
            {/* List is rendered twice so the loop has no visible jump */}
            {[...certs, ...certs].map((cert, index) => (
              <div
                key={index}
                aria-hidden={index >= certs.length}
                className="shrink-0 pr-8 w-[calc(100cqw+2rem)] md:w-[calc((100cqw+2rem)/2)] lg:w-[calc((100cqw+2rem)/3)]"
              >
                {renderCard(cert, index % certs.length)}
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {certs.length > 3 && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-outline"
          >
            {showAll ? 'Show Less' : 'View All Certificates'}
          </button>
        </div>
      )}
    </section>
  )
}

export default Certificates
