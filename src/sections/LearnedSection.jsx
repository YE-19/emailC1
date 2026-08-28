import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from '../animations'

const lessons = [
  'listening when someone needs to be heard',
  'noticing when something isn\'t okay',
  'giving people space to grow',
  'believing in someone\'s potential before they believe in themselves',
  'being there without making people feel like a burden',
]

export default function LearnedSection() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal(0.2)
  const { ref: listRef, isInView: listInView } = useScrollReveal(0.15)
  const { ref: closingRef, isInView: closingInView } = useScrollReveal(0.2)

  return (
    <section
      id="learned"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden"
      style={{ background: '#fdfcfa' }}
    >
      {/* Background large subtle numeral */}
      <div
        className="absolute font-display select-none pointer-events-none"
        style={{
          fontSize: 'clamp(160px, 28vw, 280px)',
          color: 'rgba(184,212,232,0.1)',
          fontWeight: 700,
          top: '20%',
          left: '5%',
          userSelect: 'none',
          lineHeight: 1,
        }}
      >
        03
      </div>

      {/* Background orbs */}
      <div
        className="orb"
        style={{
          width: 420,
          height: 420,
          background: 'radial-gradient(circle, #ddeef8 0%, transparent 70%)',
          top: '8%',
          right: '-80px',
        }}
      />
      <div
        className="orb"
        style={{
          width: 380,
          height: 380,
          background: 'radial-gradient(circle, #eaf5fb 0%, transparent 70%)',
          bottom: '10%',
          left: '-80px',
        }}
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={staggerContainer(0.18)}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="mb-14 text-center max-w-2xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] mb-6 font-sans-custom"
            style={{ color: '#b8d4e8', fontWeight: 500 }}
          >
            lessons carried forever
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 leading-tight"
            style={{ color: '#1c1c1c' }}
          >
            What I Learned From You?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed"
            style={{ color: '#4a4a4a', fontWeight: 300 }}
          >
            Leadership isn't always about being the loudest person in the room.
            Sometimes, it's about:
          </motion.p>
        </motion.div>

        {/* Staggered bullet list */}
        <motion.ul
          ref={listRef}
          variants={staggerContainer(0.15, 0.05)}
          initial="hidden"
          animate={listInView ? 'visible' : 'hidden'}
          className="space-y-4 mb-16 list-none p-0 max-w-2xl mx-auto"
        >
          {lessons.map((lesson, i) => (
            <motion.li
              key={i}
              variants={fadeUp}
              className="flex items-start gap-4 group rounded-xl p-3 transition-colors duration-200 hover:bg-white/60"
            >
              {/* Animated bullet dot */}
              <motion.span
                className="shrink-0 mt-2"
                initial={{ scale: 0 }}
                animate={listInView ? { scale: 1 } : { scale: 0 }}
                transition={{
                  delay: 0.05 + i * 0.15,
                  duration: 0.4,
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                }}
              >
                <span
                  className="block w-2.5 h-2.5 rounded-full"
                  style={{ background: 'linear-gradient(135deg, #6baed6, #3a7ca5)' }}
                />
              </motion.span>

              <span
                className="font-sans-custom text-base sm:text-lg leading-relaxed"
                style={{ color: '#4a4a4a', fontWeight: 300 }}
              >
                {lesson}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Closing line */}
        <motion.div
          ref={closingRef}
          variants={fadeUp}
          initial="hidden"
          animate={closingInView ? 'visible' : 'hidden'}
          className="relative pl-6 max-w-2xl mx-auto"
          style={{ borderLeft: '3px solid #b8d4e8' }}
        >
          <p
            className="font-display text-lg sm:text-xl italic leading-relaxed"
            style={{ color: '#3a7ca5' }}
          >
            And I think that's something I'll forever carry with me ♾️
          </p>
        </motion.div>
      </div>
    </section>
  )
}
