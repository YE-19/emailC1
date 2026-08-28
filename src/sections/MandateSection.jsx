import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer, scaleIn } from '../animations'
import p1 from '../assets/p1.jpg'
import p2 from '../assets/p2.jpg'
import p3 from '../assets/p3.jpg'

const photos = [
  {
    src: p1,
    caption: 'Shared memories & team moments',
    tag: 'EPSF Sphinx',
    rotate: -1.5,
  },
  {
    src: p2,
    caption: 'Field work & unforgettable days',
    tag: 'Mandate Days',
    rotate: 1.5,
  },
  {
    src: p3,
    caption: 'Milestones achieved together',
    tag: 'Growth',
    rotate: -1,
  },
]

export default function MandateSection() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal(0.2)
  const { ref: textRef, isInView: textInView } = useScrollReveal(0.2)
  const { ref: photosRef, isInView: photosInView } = useScrollReveal(0.15)
  const { ref: divRef, isInView: divInView } = useScrollReveal(0.3)

  return (
    <section
      id="mandate"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden bg-section-alt"
    >
      {/* Background large subtle numeral */}
      <div
        className="absolute font-display select-none pointer-events-none"
        style={{
          fontSize: 'clamp(160px, 28vw, 280px)',
          color: 'rgba(184,212,232,0.12)',
          fontWeight: 700,
          top: '18%',
          right: '5%',
          userSelect: 'none',
          lineHeight: 1,
        }}
      >
        02
      </div>

      {/* Decorative ambient orbs */}
      <div
        className="orb"
        style={{
          width: 440,
          height: 440,
          background: 'radial-gradient(circle, #ddeef8 0%, transparent 70%)',
          top: '-40px',
          left: '-60px',
        }}
      />
      <div
        className="orb"
        style={{
          width: 380,
          height: 380,
          background: 'radial-gradient(circle, #eaf5fb 0%, transparent 70%)',
          bottom: '5%',
          right: '-60px',
        }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={staggerContainer(0.18)}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="mb-12 text-center max-w-2xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] mb-6 font-sans-custom"
            style={{ color: '#b8d4e8', fontWeight: 500 }}
          >
            a mandate worth remembering
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 leading-tight"
            style={{ color: '#1c1c1c' }}
          >
            A Mandate{' '}
            <span
              style={{
                background: 'linear-gradient(120deg, #6baed6 0%, #3a7ca5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Worth Remembering
            </span>
          </motion.h2>
        </motion.div>

        {/* Heartfelt Text Section */}
        <motion.div
          ref={textRef}
          variants={staggerContainer(0.2, 0.05)}
          initial="hidden"
          animate={textInView ? 'visible' : 'hidden'}
          className="max-w-2xl mx-auto text-center mb-16 space-y-6"
        >
          <motion.p
            variants={fadeUp}
            className="font-display text-xl sm:text-2xl md:text-3xl leading-relaxed font-normal"
            style={{ color: '#2d3748' }}
          >
            Thank you for making this year more than just work.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-sans-custom text-base sm:text-lg leading-relaxed font-light"
            style={{ color: '#5a5a5a' }}
          >
            There were lessons, challenges, stressful days, and moments I'll probably remember for a long time.
          </motion.p>

          {/* Highlight Quote Box */}
          <motion.div
            variants={fadeUp}
            className="relative rounded-2xl p-6 sm:p-8 mt-6 overflow-hidden text-center"
            style={{
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(184, 212, 232, 0.6)',
              boxShadow: '0 8px 32px rgba(107, 174, 214, 0.12)',
            }}
          >
            <p
              className="font-display text-lg sm:text-xl md:text-2xl italic leading-relaxed"
              style={{ color: '#3a7ca5', fontWeight: 500 }}
            >
              "And somehow, you managed to make the journey a little easier for the people around you." 🩵
            </p>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          ref={divRef}
          className="divider-blue mb-16"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={divInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          style={{ transformOrigin: 'center' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* 📸 Memory Photos Showcase (p1, p2, p3) */}
        <motion.div
          ref={photosRef}
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          animate={photosInView ? 'visible' : 'hidden'}
          className="mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                whileHover={{
                  scale: 1.03,
                  rotate: 0,
                  transition: { duration: 0.3, ease: 'easeOut' },
                }}
                className="group relative rounded-3xl overflow-hidden p-3 transition-shadow duration-300"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1.5px solid rgba(184, 212, 232, 0.65)',
                  boxShadow: '0 12px 36px rgba(107, 174, 214, 0.16), 0 4px 12px rgba(0,0,0,0.03)',
                  transform: `rotate(${photo.rotate}deg)`,
                }}
              >
                {/* Photo image container */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Subtle inner gradient shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Caption / Tag */}
                <div className="pt-3.5 pb-1 px-2 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[10px] font-sans-custom uppercase tracking-wider font-bold text-[#3a7ca5]">
                      {photo.tag}
                    </span>
                    <p className="font-display italic text-xs sm:text-sm text-[#4a4a4a] mt-0.5 font-medium line-clamp-1">
                      {photo.caption}
                    </p>
                  </div>
                  <span className="text-xs opacity-75">🩵</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
