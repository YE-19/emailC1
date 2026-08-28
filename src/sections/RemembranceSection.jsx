import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from '../animations'

export default function RemembranceSection() {
  const { ref, isInView } = useScrollReveal(0.25)
  const { ref: divRef, isInView: divInView } = useScrollReveal(0.4)

  return (
    <section
      id="remembrance"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden"
      style={{ background: '#fdfcfa' }}
    >
      {/* Subtle large background numeral */}
      <div
        className="absolute font-display select-none pointer-events-none"
        style={{
          fontSize: 'clamp(160px, 30vw, 300px)',
          color: 'rgba(184,212,232,0.1)',
          fontWeight: 700,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          userSelect: 'none',
          lineHeight: 1,
        }}
      >
        01
      </div>

      <motion.div
        ref={ref}
        variants={staggerContainer(0.2, 0.1)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative z-10 text-center max-w-3xl mx-auto"
      >
        {/* Section label */}
        <motion.p
          variants={fadeUp}
          className="text-xs uppercase tracking-[0.3em] mb-10 font-sans-custom"
          style={{ color: '#b8d4e8', fontWeight: 500 }}
        >
          a remembrance
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="font-display text-2xl sm:text-3xl md:text-4xl leading-relaxed mb-6"
          style={{ color: '#4a4a4a', fontWeight: 400 }}
        >
          Some people are remembered for what they achieved.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="font-display text-2xl sm:text-3xl md:text-4xl leading-relaxed mb-8"
          style={{ color: '#4a4a4a', fontWeight: 400 }}
        >
          Others are remembered for how they made people feel.
        </motion.p>

        <motion.div
          ref={divRef}
          className="divider-blue mb-10"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={divInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          style={{ transformOrigin: 'center' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p
          variants={fadeUp}
          className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight"
          style={{ color: '#1c1c1c', fontWeight: 700 }}
        >
          But You'll be remembered for{' '}
          <span
            style={{
              background: 'linear-gradient(120deg, #6baed6 0%, #3a7ca5 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            both
          </span>
          . 🩵
        </motion.p>
      </motion.div>
    </section>
  )
}
