import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from '../animations'

const wishes = [
  'Keep learning.',
  'Keep growing.',
  'Keep making an impact 🩵🫶🏻♾️🫆',
]

export default function NextChapterSection() {
  const { ref, isInView } = useScrollReveal(0.15)
  const { ref: wishRef, isInView: wishInView } = useScrollReveal(0.2)

  return (
    <section
      id="next-chapter"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden"
      style={{ background: '#fdfcfa' }}
    >
      {/* Soft radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(184,212,232,0.15) 0%, transparent 70%)',
        }}
      />
      <div
        className="orb"
        style={{
          width: 450,
          height: 450,
          background: 'radial-gradient(circle, #ddeef8 0%, transparent 70%)',
          top: '5%',
          right: '-100px',
        }}
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] mb-8 font-sans-custom"
            style={{ color: '#b8d4e8', fontWeight: 500 }}
          >
            what's ahead
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-10 leading-tight"
            style={{ color: '#1c1c1c' }}
          >
            To the{' '}
            <span
              style={{
                background: 'linear-gradient(120deg, #6baed6 0%, #3a7ca5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Next Chapter
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed mb-6"
            style={{ color: '#5a5a5a', fontWeight: 300 }}
          >
            You deserve so much more than this certificate. This is only one
            recognition of the impact you've already made.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed mb-10"
            style={{ color: '#5a5a5a', fontWeight: 300 }}
          >
            You deserve every good thing that's waiting for you. I hope your next
            chapter brings you{' '}
            <span style={{ color: '#3a7ca5' }}>bigger opportunities</span>,{' '}
            <span style={{ color: '#3a7ca5' }}>meaningful work</span>,{' '}
            <span style={{ color: '#3a7ca5' }}>people who appreciate you</span>,
            and a version of life that feels even more like yours.
          </motion.p>
        </motion.div>

        {/* Wishes stagger */}
        <motion.div
          ref={wishRef}
          variants={staggerContainer(0.22, 0.1)}
          initial="hidden"
          animate={wishInView ? 'visible' : 'hidden'}
          className="space-y-2"
        >
          {wishes.map((wish, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className="font-display font-semibold leading-snug"
              style={{
                fontSize: i === 2 ? '1.5rem' : '1.75rem',
                color: i === 2 ? '#6baed6' : '#1c1c1c',
              }}
            >
              {wish}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
