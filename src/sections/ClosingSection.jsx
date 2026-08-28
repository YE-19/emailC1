import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer, scaleIn } from '../animations'
import p4 from '../assets/p4.jpg'

const closingLines = [
  'For the lessons.',
  'For the support.',
  'For the time.',
  'For the little moments.',
]

export default function ClosingSection() {
  const { ref, isInView } = useScrollReveal(0.1)
  const { ref: linesRef, isInView: linesInView } = useScrollReveal(0.15)
  const { ref: certRef, isInView: certInView } = useScrollReveal(0.15)
  const { ref: finalRef, isInView: finalInView } = useScrollReveal(0.2)

  return (
    <section
      id="closing"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #f0f8ff 0%, #fdfcfa 40%, #e8f4fb 100%)',
      }}
    >
      {/* Background orbs */}
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, #ddeef8 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center">
        {/* "Forever Thank You" heading */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.25, 0.1)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] mb-10 font-sans-custom"
            style={{ color: '#b8d4e8', fontWeight: 500 }}
          >
            forever
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display leading-tight mb-2"
            style={{ color: '#1c1c1c', fontSize: 'clamp(2.4rem, 7vw, 5rem)', fontWeight: 700 }}
          >
            <span
              style={{
                background: 'linear-gradient(120deg, #6baed6 0%, #3a7ca5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Forever
            </span>{' '}
            Thank You, Omar
          </motion.h2>

          {/* Animated divider */}
          <motion.div
            className="divider-blue mx-auto mt-6 mb-12"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'center' }}
          />
        </motion.div>

        {/* Staggered closing lines */}
        <motion.div
          ref={linesRef}
          variants={staggerContainer(0.18, 0.05)}
          initial="hidden"
          animate={linesInView ? 'visible' : 'hidden'}
          className="space-y-2 mb-10"
        >
          {closingLines.map((line, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className="font-sans-custom text-lg sm:text-xl"
              style={{ color: '#4a4a4a', fontWeight: 300 }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* 🏆 Certificate of Recognition Showcase (p4) */}
        <motion.div
          ref={certRef}
          variants={scaleIn}
          initial="hidden"
          animate={certInView ? 'visible' : 'hidden'}
          className="mb-14 px-2"
        >
          <div
            className="relative rounded-3xl overflow-hidden p-4 sm:p-5 shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
            style={{
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1.5px solid rgba(184, 212, 232, 0.75)',
              boxShadow: '0 20px 60px rgba(107, 174, 214, 0.24), 0 4px 16px rgba(58, 124, 165, 0.08)',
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

        {/* Final closing paragraph */}
        <motion.div
          ref={finalRef}
          variants={staggerContainer(0.2, 0.05)}
          initial="hidden"
          animate={finalInView ? 'visible' : 'hidden'}
        >
          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed mb-6"
            style={{ color: '#5a5a5a', fontWeight: 300 }}
          >
            And for being someone I'll always be grateful I crossed paths with.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed mb-4"
            style={{ color: '#5a5a5a', fontWeight: 300 }}
          >
            Thank you for being the person who had the greatest impact on me
            throughout this mandate. 🩵
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed mb-16"
            style={{ color: '#6baed6', fontWeight: 400 }}
          >
            Wishing you nothing but success in everything that's coming. 🩵
          </motion.p>

          {/* Signature */}
          <motion.div
            variants={fadeUp}
            className="relative inline-block"
          >
            <p
              className="font-display text-2xl italic"
              style={{ color: '#3a7ca5', fontWeight: 400 }}
            >
              simply zahraa
            </p>
            <motion.div
              className="mt-2 h-px mx-auto"
              style={{
                width: '80%',
                background: 'linear-gradient(90deg, transparent, #b8d4e8, transparent)',
              }}
              initial={{ opacity: 0 }}
              animate={finalInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            />
          </motion.div>

          {/* Emoji trail */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex justify-center gap-3 text-2xl"
          >
            {['🩵', '🫶🏻', '♾️', '🫆'].map((emoji, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
                className="inline-block"
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
