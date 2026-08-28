import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer, scaleIn } from '../animations'
import p4 from '../assets/p4.jpg'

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

          {/* Certificate showcase */}
          <motion.div
            variants={scaleIn}
            className="my-10 px-2 max-w-lg mx-auto"
          >
            <div
              className="relative rounded-3xl overflow-hidden p-4 sm:p-5 shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
              style={{
                background: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1.5px solid rgba(184, 212, 232, 0.75)',
                boxShadow:
                  '0 20px 60px rgba(107, 174, 214, 0.24), 0 4px 16px rgba(58, 124, 165, 0.08)',
              }}
            >
              {/* Certificate image */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-md">
                <img
                  src={p4}
                  alt="Certificate of Recognition - EPSF Sphinx"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>

              {/* Certificate badge info */}
              <div className="pt-4 pb-1 text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans-custom uppercase tracking-wider font-bold bg-[#e8f4fb] text-[#3a7ca5]">
                  <span>🏆</span>
                  <span>Extraordinary Performance • Mandate 2025-26</span>
                </span>
              </div>
            </div>
          </motion.div>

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
