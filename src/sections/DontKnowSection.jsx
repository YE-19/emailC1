import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from '../animations'

export default function DontKnowSection() {
  const { ref, isInView } = useScrollReveal(0.2)

  return (
    <section
      id="dont-know"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden bg-section-alt"
    >
      {/* Background orbs */}
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, #ddeef8 0%, transparent 70%)',
          top: '-60px',
          left: '-60px',
        }}
      />
      <div
        className="orb"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, #eaf5fb 0%, transparent 70%)',
          bottom: '-40px',
          right: '-40px',
        }}
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center">
        <motion.div
          ref={ref}
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section label */}
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] mb-8 font-sans-custom"
            style={{ color: '#b8d4e8', fontWeight: 500 }}
          >
            what you probably don't know
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-12 leading-tight"
            style={{ color: '#1c1c1c' }}
          >
            What You Probably Don't Know?
          </motion.h2>

          {/* Main body text */}
          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed mb-10"
            style={{ color: '#5a5a5a', fontWeight: 300 }}
          >
            You probably don't realize how much small acts of kindness can stay
            with someone. Sometimes, it's not the big moments that make the
            biggest difference.
          </motion.p>

          {/* Highlighted quote block */}
          <motion.div
            variants={fadeUp}
            className="relative rounded-2xl px-10 py-10 mb-10 overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.9)',
              border: '1px solid rgba(107,174,214,0.35)',
              boxShadow: '0 8px 48px rgba(107,174,214,0.14)',
            }}
          >
            {/* Decorative quote mark */}
            <div
              className="absolute top-3 left-6 font-display select-none pointer-events-none leading-none"
              style={{ fontSize: '6rem', color: 'rgba(184,212,232,0.25)', lineHeight: 1 }}
            >
              "
            </div>

            <div className="relative z-10 space-y-5">
              <p
                className="font-display text-xl sm:text-2xl font-semibold leading-snug"
                style={{ color: '#3a7ca5' }}
              >
                It's a few words at the right time.
              </p>
              <p
                className="font-sans-custom text-base sm:text-lg leading-relaxed"
                style={{ color: '#4a4a4a', fontWeight: 300 }}
              >
                Someone choosing to listen. Someone reminding you that you're
                capable when you've temporarily forgotten.
              </p>
              <p
                className="font-display text-lg sm:text-xl italic font-medium"
                style={{ color: '#6baed6' }}
              >
                Those are the things people carry with them 🫶🏻
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
