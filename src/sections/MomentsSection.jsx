import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer, scaleIn } from '../animations'

const moments = [
  {
    number: '01',
    title: 'You once told me that I wasn\'t late.',
    body: `Maybe it was just a conversation for you. But for me, it was one of those conversations that healed something in me. You reminded me that a difficult chapter doesn't mean the story is over. And I genuinely hope you know that your words can have that kind of impact.`,
  },
  {
    number: '02',
    title: 'You made me feel understood.',
    body: `There was another moment when I was overwhelmed, and you reminded me that being emotionally affected by things isn't something wrong with me. You shared some of your own experiences with me, experiences that felt so similar to mine, and helped me understand how to deal with what I was going through. You didn't just tell me it would be okay; you helped me understand how to make it okay.`,
  },
  {
    number: '03',
    title: 'You gave me a second chance.',
    body: `There was a time when I had wronged you, and I came to you wanting to explain myself and make things right. You listened to me for an entire hour, without rushing me or making me feel judged. And after hearing me out, you gave me a second chance.`,
  },
]

function MomentCard({ moment, index }) {
  const { ref, isInView } = useScrollReveal(0.15)

  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.08 }}
      className="group relative rounded-2xl p-8 sm:p-10 transition-all duration-500"
      style={{
        background: 'rgba(255,255,255,0.9)',
        border: '1px solid rgba(184,212,232,0.4)',
        boxShadow: '0 4px 32px rgba(107,174,214,0.1)',
      }}
      whileHover={{
        y: -6,
        boxShadow: '0 16px 56px rgba(107,174,214,0.22)',
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
    >
      {/* Large number watermark */}
      <div
        className="absolute top-4 right-6 font-display font-bold select-none pointer-events-none leading-none"
        style={{
          fontSize: '5rem',
          color: 'rgba(184,212,232,0.25)',
          lineHeight: 1,
        }}
      >
        {moment.number}
      </div>

      {/* Moment number badge */}
      <div className="flex items-center gap-3 mb-5">
        <span
          className="text-xs font-sans-custom font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
          style={{
            background: 'rgba(184,212,232,0.3)',
            color: '#3a7ca5',
            border: '1px solid rgba(107,174,214,0.3)',
          }}
        >
          Moment {moment.number}
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-display text-xl sm:text-2xl font-semibold mb-4 leading-snug"
        style={{ color: '#1c1c1c' }}
      >
        {moment.title}
      </h3>

      {/* Body */}
      <div
        className="font-sans-custom text-sm sm:text-base leading-relaxed flex flex-col gap-2"
        style={{ color: '#5a5a5a', fontWeight: 300 }}
      >
        {moment.body
          .split(/(?<=\.)(?:\s+|\n+)/)
          .map((sentence) => sentence.trim())
          .filter(Boolean)
          .map((sentence, idx) => (
            <p key={idx} className="m-0">
              {sentence}
            </p>
          ))}
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="mt-6 h-px"
        style={{
          background:
            'linear-gradient(90deg, rgba(107,174,214,0.6) 0%, rgba(107,174,214,0) 100%)',
        }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ delay: 0.3 + index * 0.08, duration: 0.7, ease: 'easeOut' }}
        style={{ transformOrigin: 'left', background: 'linear-gradient(90deg, rgba(107,174,214,0.5) 0%, transparent 100%)', height: '1px', marginTop: '1.5rem' }}
      />
    </motion.div>
  )
}

export default function MomentsSection() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal(0.2)
  const { ref: closingRef, isInView: closingInView } = useScrollReveal(0.2)

  return (
    <section
      id="moments"
      className="relative px-6 py-32 overflow-hidden"
      style={{ background: '#fdfcfa' }}
    >
      {/* Background orb */}
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, #eaf5fb 0%, transparent 70%)',
          bottom: '-80px',
          left: '-100px',
        }}
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={staggerContainer(0.18)}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] mb-6 font-sans-custom"
            style={{ color: '#b8d4e8', fontWeight: 500 }}
          >
            moments that stayed
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 leading-tight"
            style={{ color: '#1c1c1c' }}
          >
            3 Moments I'll Never Forget
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed max-w-xl mx-auto"
            style={{ color: '#7a7a7a', fontWeight: 300 }}
          >
            There are three moments from this year that stayed with me more than
            you probably realize.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <div className="flex flex-col gap-6 mb-16">
          {moments.map((moment, i) => (
            <MomentCard key={i} moment={moment} index={i} />
          ))}
        </div>

        {/* Closing gratitude block */}
        <motion.div
          ref={closingRef}
          variants={staggerContainer(0.2)}
          initial="hidden"
          animate={closingInView ? 'visible' : 'hidden'}
          className="rounded-2xl px-8 py-10 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(184,212,232,0.2) 0%, rgba(221,238,248,0.3) 100%)',
            border: '1px solid rgba(184,212,232,0.4)',
          }}
        >
          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-sm sm:text-base leading-relaxed mb-4"
            style={{ color: '#4a4a4a', fontWeight: 300 }}
          >
            Thank you, Omar for giving me{' '}
            <strong className="font-semibold" style={{ color: '#1c1c1c' }}>
              one of the most valuable things you have: your time
            </strong>
            .<br />
            <strong className="font-semibold" style={{ color: '#1c1c1c' }}>
              Three different moments, three long conversations
            </strong>
            , and every time, you gave me an hour of your time when you never
            had to. You{' '}
            <strong style={{ color: '#3a7ca5' }}>listened</strong>,{' '}
            <strong style={{ color: '#3a7ca5' }}>shared</strong> your own
            experiences, and{' '}
            <strong style={{ color: '#3a7ca5' }}>helped</strong> me see things
            differently.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-display text-base sm:text-lg italic leading-relaxed"
            style={{ color: '#3a7ca5' }}
          >
            Thank you for being there even when you didn't have to be, and for
            patiently holding space for emotions that weren't yours to carry.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 font-sans-custom text-sm"
            style={{ color: '#6baed6' }}
          >
            I'll never take that for granted. Forever grateful for your{' '}
            <strong>patience</strong>, <strong>understanding</strong>, and{' '}
            <strong>kindness</strong>. 🩵
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
