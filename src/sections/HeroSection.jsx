import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, fadeIn, staggerContainer } from '../animations'

export default function HeroSection() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal(0.3)
  const { ref: cardRef, isInView: cardInView } = useScrollReveal(0.2)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden bg-hero"
    >
      {/* Decorative orbs */}
      <div
        className="orb"
        style={{
          width: 420,
          height: 420,
          background: 'radial-gradient(circle, #ddeef8 0%, transparent 70%)',
          top: '-80px',
          right: '-60px',
        }}
      />
      <div
        className="orb"
        style={{
          width: 280,
          height: 280,
          background: 'radial-gradient(circle, #eaf5fb 0%, transparent 70%)',
          bottom: '40px',
          left: '-40px',
        }}
      />

      {/* Tagline above */}
      <motion.p
        ref={headerRef}
        variants={fadeIn}
        initial="hidden"
        animate={headerInView ? 'visible' : 'hidden'}
        className="text-xs uppercase tracking-[0.25em] mb-8 font-sans-custom"
        style={{ color: '#6baed6', fontWeight: 500 }}
      >
        a letter of appreciation
      </motion.p>

      {/* Email card */}
      <motion.div
        ref={cardRef}
        variants={staggerContainer(0.14, 0.15)}
        initial="hidden"
        animate={cardInView ? 'visible' : 'hidden'}
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 8px 60px rgba(107,174,214,0.18), 0 2px 12px rgba(107,174,214,0.08)',
          border: '1px solid rgba(184,212,232,0.35)',
        }}
      >
        {/* Email top bar */}
        <motion.div
          variants={fadeUp}
          className="flex items-center gap-2 px-6 py-4"
          style={{
            borderBottom: '1px solid rgba(184,212,232,0.4)',
            background: 'rgba(221,238,248,0.4)',
          }}
        >
          <div className="w-3 h-3 rounded-full" style={{ background: '#f8c8c8' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#fce2a8' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#c8e6c9' }} />
          <span
            className="ml-4 text-xs font-sans-custom tracking-widest uppercase"
            style={{ color: '#7a7a7a', fontWeight: 500 }}
          >
            New Message
          </span>
        </motion.div>

        {/* Email fields */}
        <div className="px-8 py-8">
          {/* From */}
          <motion.div
            variants={fadeUp}
            className="flex items-baseline gap-4 pb-4"
            style={{ borderBottom: '1px solid rgba(184,212,232,0.25)' }}
          >
            <span
              className="text-xs uppercase tracking-widest font-sans-custom w-16 shrink-0"
              style={{ color: '#6baed6', fontWeight: 600 }}
            >
              From
            </span>
            <span className="font-sans-custom text-sm italic" style={{ color: '#4a4a4a' }}>
              simply zahraa
            </span>
          </motion.div>

          {/* To */}
          <motion.div
            variants={fadeUp}
            className="flex items-baseline gap-4 py-4"
            style={{ borderBottom: '1px solid rgba(184,212,232,0.25)' }}
          >
            <span
              className="text-xs uppercase tracking-widest font-sans-custom w-16 shrink-0"
              style={{ color: '#6baed6', fontWeight: 600 }}
            >
              To
            </span>
            <div>
              <span className="font-display font-semibold text-base" style={{ color: '#1c1c1c' }}>
                Omar Salah
              </span>
              <span
                className="ml-2 text-sm font-sans-custom italic"
                style={{ color: '#7a7a7a' }}
              >
                (best leader ever)
              </span>
            </div>
          </motion.div>

          {/* Subject */}
          <motion.div
            variants={fadeUp}
            className="flex items-baseline gap-4 pt-4 pb-8"
            style={{ borderBottom: '1px solid rgba(184,212,232,0.25)' }}
          >
            <span
              className="text-xs uppercase tracking-widest font-sans-custom w-16 shrink-0"
              style={{ color: '#6baed6', fontWeight: 600 }}
            >
              Subject
            </span>
            <span
              className="font-display text-xl font-semibold leading-snug"
              style={{ color: '#1c1c1c' }}
            >
              The impact you leave behind 🫆
            </span>
          </motion.div>

          {/* Body teaser */}
          <motion.p
            variants={fadeUp}
            className="pt-6 font-sans-custom text-sm leading-relaxed"
            style={{ color: '#7a7a7a' }}
          >
            This is not just a message. It's a collection of moments, feelings, and
            lessons that changed the way the way I see everything ! <br />  Scroll to
            read. 🩵
          </motion.p>

          {/* Scroll cue */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2 mt-8"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-1"
            >
              <div
                className="w-px h-8"
                style={{ background: 'linear-gradient(to bottom, #b8d4e8, transparent)' }}
              />
              <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                <path d="M1 1l5 5 5-5" stroke="#6baed6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
            <span className="text-xs font-sans-custom" style={{ color: '#b8d4e8', letterSpacing: '0.12em' }}>
              scroll to read
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
