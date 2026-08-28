import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer, scaleIn } from '../animations'
import p1 from '../assets/p1.jpg'
import p2 from '../assets/p2.jpg'
import p3 from '../assets/p3.jpg'

const lessons = [
  'listening when someone needs to be heard',
  'noticing when something isn\'t okay',
  'giving people space to grow',
  'believing in someone\'s potential before they believe in themselves',
  'being there without making people feel like a burden',
]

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

export default function LearnedSection() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal(0.2)
  const { ref: listRef, isInView: listInView } = useScrollReveal(0.15)
  const { ref: photosRef, isInView: photosInView } = useScrollReveal(0.15)
  const { ref: closingRef, isInView: closingInView } = useScrollReveal(0.2)

  return (
    <section
      id="learned"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden bg-section-alt"
    >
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

      <div className="relative z-10 w-full max-w-4xl mx-auto">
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
              className="flex items-start gap-4 group"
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
                  className="block w-2 h-2 rounded-full"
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

        {/* 📸 Memory Photos Showcase (p1, p2, p3) */}
        <motion.div
          ref={photosRef}
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          animate={photosInView ? 'visible' : 'hidden'}
          className="mb-16"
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
                  background: 'rgba(255, 255, 255, 0.88)',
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
