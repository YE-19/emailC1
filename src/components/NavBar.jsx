import { motion, useScroll, useTransform } from 'framer-motion'

const navItems = [
  { href: '#hero', label: 'Letter' },
  { href: '#remembrance', label: 'Remembrance' },
  { href: '#mandate', label: 'Mandate' },
  { href: '#learned', label: 'Lessons' },
  { href: '#moments', label: 'Moments' },
  { href: '#dont-know', label: 'Kindness' },
  { href: '#next-chapter', label: 'Next Chapter' },
  { href: '#closing', label: 'Thank You' },
]

export default function NavBar() {
  const { scrollYProgress } = useScroll()

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: 'rgba(253,252,250,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(184,212,232,0.25)',
      }}
    >
      {/* Logo / Name */}
      <motion.a
        href="#hero"
        className="font-display text-lg font-semibold"
        style={{ color: '#3a7ca5' }}
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        to Omar 🩵
      </motion.a>

      {/* Nav links — hidden on small screens */}
      <nav className="hidden md:flex items-center gap-6">
        {navItems.map((item, i) => (
          <motion.a
            key={item.href}
            href={item.href}
            className="font-sans-custom text-xs tracking-wide transition-colors duration-200"
            style={{ color: '#7a7a7a', fontWeight: 500 }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 * i }}
            onMouseEnter={(e) => (e.target.style.color = '#3a7ca5')}
            onMouseLeave={(e) => (e.target.style.color = '#7a7a7a')}
          >
            {item.label}
          </motion.a>
        ))}
      </nav>

      {/* Scroll progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-px origin-left"
        style={{
          scaleX: scrollYProgress,
          background: 'linear-gradient(90deg, #b8d4e8, #3a7ca5)',
          width: '100%',
        }}
      />
    </header>
  )
}
