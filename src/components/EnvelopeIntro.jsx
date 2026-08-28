import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Synthesize a soft, heavenly chime chord using Web Audio API
function playChimeSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    const ctx = new AudioContext()
    if (ctx.state === 'suspended') {
      ctx.resume()
    }

    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51] // C5, E5, G5, C6, E6
    const now = ctx.currentTime

    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + index * 0.08)

      gain.gain.setValueAtTime(0, now + index * 0.08)
      gain.gain.linearRampToValueAtTime(0.12, now + index * 0.08 + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 1.5)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now + index * 0.08)
      osc.stop(now + index * 0.08 + 1.6)
    })
  } catch {
    // Graceful fallback
  }
}

// Sparkle burst particles
const burstParticles = [
  { id: 1, x: -120, y: -160, scale: 1.3, emoji: '🩵', delay: 0.05 },
  { id: 2, x: 110, y: -170, scale: 1.2, emoji: '✨', delay: 0.1 },
  { id: 3, x: -160, y: -90, scale: 1, emoji: '✦', delay: 0.15 },
  { id: 4, x: 155, y: -100, scale: 1.2, emoji: '🩵', delay: 0.08 },
  { id: 5, x: -135, y: 60, scale: 0.9, emoji: '✨', delay: 0.2 },
  { id: 6, x: 140, y: 70, scale: 1.1, emoji: '✦', delay: 0.18 },
  { id: 7, x: 0, y: -200, scale: 1.4, emoji: '💌', delay: 0.02 },
  { id: 8, x: -70, y: -210, scale: 1.1, emoji: '🫆', delay: 0.14 },
  { id: 9, x: 80, y: -205, scale: 1.1, emoji: '🫶🏻', delay: 0.1 },
  { id: 10, x: -190, y: -30, scale: 0.9, emoji: '✨', delay: 0.25 },
  { id: 11, x: 185, y: -40, scale: 1, emoji: '🩵', delay: 0.2 },
]

export default function EnvelopeIntro({ onOpen }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Interactive parallax tilt
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 14
      const y = (e.clientY / innerHeight - 0.5) * 14
      setMousePos({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Proceed to main website
  const proceedToWebsite = useCallback(() => {
    if (isExiting) return
    setIsExiting(true)
    setTimeout(() => {
      onOpen()
    }, 700)
  }, [isExiting, onOpen])

  // Open the envelope
  const handleOpen = useCallback(() => {
    if (isOpen) {
      proceedToWebsite()
      return
    }
    setIsOpen(true)
    playChimeSound()
  }, [isOpen, proceedToWebsite])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(12px)',
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden select-none cursor-pointer"
          style={{
            background: 'linear-gradient(150deg, #fbfcfd 0%, #f0f7fc 40%, #e6f2fa 100%)',
          }}
          onClick={handleOpen}
        >
          {/* Ambient Blurred Background Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.45, 0.65, 0.45],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="orb"
            style={{
              width: 580,
              height: 580,
              background: 'radial-gradient(circle, #b8d4e8 0%, rgba(221,238,248,0.2) 70%)',
              top: '-15%',
              right: '-10%',
            }}
          />
          <motion.div
            animate={{
              scale: [1.15, 1, 1.15],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
            className="orb"
            style={{
              width: 520,
              height: 520,
              background: 'radial-gradient(circle, #cde6f7 0%, rgba(232,244,251,0.2) 70%)',
              bottom: '-15%',
              left: '-10%',
            }}
          />

          {/* Ambient Sparkles */}
          {[
            { top: '10%', left: '15%', size: 16, delay: 0 },
            { top: '15%', right: '18%', size: 20, delay: 1.2 },
            { top: '80%', left: '16%', size: 18, delay: 2.1 },
            { top: '85%', right: '15%', size: 14, delay: 0.8 },
            { top: '48%', left: '8%', size: 22, delay: 1.7 },
            { top: '50%', right: '10%', size: 16, delay: 2.5 },
          ].map((sparkle, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{
                top: sparkle.top,
                left: sparkle.left,
                right: sparkle.right,
                fontSize: sparkle.size,
                color: '#6baed6',
              }}
              animate={{
                y: [0, -12, 0],
                opacity: [0.25, 0.8, 0.25],
                scale: [0.85, 1.2, 0.85],
              }}
              transition={{
                repeat: Infinity,
                duration: 3.8,
                delay: sparkle.delay,
                ease: 'easeInOut',
              }}
            >
              ✦
            </motion.div>
          ))}

          {/* 1) STATE: FULL LETTER PAPER SHEET (Dead-centered in the exact middle of the screen) */}
          <AnimatePresence>
            {isOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-auto">
                <motion.div
                  key="centered-full-letter"
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.75,
                      delay: 0.25,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    filter: 'blur(8px)',
                    transition: { duration: 0.4 },
                  }}
                  className="relative w-full max-w-lg rounded-3xl p-6 sm:p-9 shadow-2xl cursor-pointer"
                  style={{
                    background: 'rgba(255, 255, 255, 0.96)',
                    backdropFilter: 'blur(28px)',
                    WebkitBackdropFilter: 'blur(28px)',
                    border: '1.5px solid rgba(184, 212, 232, 0.9)',
                    boxShadow: '0 25px 70px rgba(107, 174, 214, 0.32), 0 6px 20px rgba(58, 124, 165, 0.1)',
                  }}
                  onClick={(e) => {
                    e.stopPropagation()
                    proceedToWebsite()
                  }}
                >
                  {/* Paper Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-blue-100/80">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#f8c8c8]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#fce2a8]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#c8e6c9]" />
                      <span className="ml-2 text-[10px] uppercase tracking-[0.25em] font-sans-custom font-bold text-[#3a7ca5]">
                        Personal Appreciation Letter
                      </span>
                    </div>

                    <span className="text-base">🩵</span>
                  </div>

                  {/* Metadata Header */}
                  <div className="py-4 space-y-2 border-b border-blue-100/70 text-xs font-sans-custom text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-[#6baed6] uppercase font-bold tracking-wider w-12">From</span>
                      <span className="text-[#4a4a4a] italic font-medium">simply zahraa</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#6baed6] uppercase font-bold tracking-wider w-12">To</span>
                      <span className="text-[#1c1c1c] font-bold">Omar Salah <span className="text-[#7a7a7a] font-normal italic">(best leader ever)</span></span>
                    </div>
                  </div>

                  {/* Letter Body */}
                  <div className="py-5 sm:py-6 text-left">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1c1c1c] leading-snug">
                      The impact you leave behind 🫆
                    </h3>

                    <p className="font-sans-custom text-sm sm:text-base text-[#4a4a4a] mt-4 leading-relaxed font-light">
                      This is not just a message. It's a collection of moments, feelings, and lessons that changed the way I see leadership and myself.
                    </p>

                    <p className="font-sans-custom text-xs sm:text-sm text-[#6baed6] mt-3 font-medium">
                      Thank you for being the person who had the greatest impact on me throughout this journey. 🩵
                    </p>
                  </div>

                  {/* Letter Signature & CTA Button */}
                  <div className="pt-4 border-t border-blue-100/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-display italic text-base text-[#3a7ca5] font-semibold">
                      simply zahraa
                    </span>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        proceedToWebsite()
                      }}
                      className="w-full sm:w-auto px-7 py-3 rounded-full flex items-center justify-center gap-2 font-sans-custom text-xs font-bold tracking-wider uppercase shadow-md cursor-pointer text-white"
                      style={{
                        background: 'linear-gradient(135deg, #6baed6 0%, #3a7ca5 100%)',
                        boxShadow: '0 6px 20px rgba(107, 174, 214, 0.4)',
                      }}
                    >
                      <span>Open Full Website 🩵</span>
                      <span>→</span>
                    </motion.button>
                  </div>

                  <p className="text-[11px] text-center text-[#8a9ba8] mt-3 font-sans-custom">
                    Click anywhere to explore the full story
                  </p>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* 2) STATE: INITIAL CLOSED ENVELOPE + NOTIFICATION BANNER */}
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 w-full max-w-md flex flex-col items-center justify-center"
            >
              {/* Top Mail Notification Banner */}
              <motion.div
                initial={{ opacity: 0, y: -25, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  x: mousePos.x * 0.35,
                }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                whileHover={{ scale: 1.02 }}
                className="w-full mb-6 px-5 py-4 rounded-3xl flex items-center gap-4 transition-transform cursor-pointer"
                style={{
                  background: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                  border: '1.5px solid rgba(184, 212, 232, 0.85)',
                  boxShadow: '0 16px 40px rgba(107, 174, 214, 0.2), 0 4px 12px rgba(58, 124, 165, 0.06)',
                }}
              >
                {/* Mail Icon */}
                <div className="relative shrink-0">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md p-2.5"
                    style={{
                      background: 'linear-gradient(135deg, #6baed6 0%, #3a7ca5 100%)',
                      boxShadow: '0 6px 16px rgba(58, 124, 165, 0.35)',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>

                  {/* Red/Coral Notification Badge */}
                  <motion.span
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md ring-2 ring-white"
                    style={{ background: 'linear-gradient(135deg, #ff6b6b 0%, #e04444 100%)' }}
                  >
                    1
                  </motion.span>
                </div>

                {/* Notification Details */}
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#3a7ca5] animate-pulse" />
                      <span
                        className="text-[10px] font-sans-custom uppercase tracking-wider font-bold"
                        style={{ color: '#3a7ca5' }}
                      >
                        Mail • Just Now
                      </span>
                    </div>
                    <span
                      className="text-[10px] font-sans-custom px-2 py-0.5 rounded-full font-medium"
                      style={{ background: '#e8f4fb', color: '#3a7ca5' }}
                    >
                      Special Gift
                    </span>
                  </div>
                  
                  <h3
                    className="font-display text-sm font-bold truncate leading-tight mt-0.5"
                    style={{ color: '#1c1c1c' }}
                  >
                    New Letter for Omar Salah 🩵
                  </h3>
                  
                  <p className="text-xs font-sans-custom truncate mt-0.5" style={{ color: '#555555' }}>
                    <span className="text-[#3a7ca5] font-semibold">simply zahraa:</span> "The impact you leave behind..."
                  </p>
                </div>
              </motion.div>

              {/* 3D Envelope Container */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  transition: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
                }}
                whileHover={{ scale: 1.02 }}
                className="relative w-[340px] sm:w-[410px] h-[230px] sm:h-[250px] rounded-2xl cursor-pointer"
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: 1200,
                }}
              >
                {/* Envelope Back Plate */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #d3e7f5 0%, #badbf2 100%)',
                    boxShadow: '0 28px 70px rgba(107, 174, 214, 0.32), 0 8px 24px rgba(58, 124, 165, 0.12)',
                    border: '1.5px solid rgba(184, 212, 232, 0.9)',
                  }}
                />

                {/* Decorative Stamp on Top Right */}
                <div
                  className="absolute top-4 right-4 z-[4] px-2.5 py-1.5 rounded bg-white/85 border border-[#b8d4e8] shadow-sm flex items-center gap-1.5 pointer-events-none"
                  style={{ transform: 'rotate(2deg)' }}
                >
                  <span className="text-[9px] font-sans-custom uppercase tracking-wider text-[#3a7ca5] font-bold">
                    Air Mail
                  </span>
                  <span className="text-[11px]">🕊️</span>
                </div>

                {/* Letter Inside Mock */}
                <div
                  className="absolute left-4 right-4 top-3 bottom-3 rounded-2xl p-5 flex flex-col justify-between"
                  style={{
                    background: 'linear-gradient(180deg, #ffffff 0%, #fdfefe 100%)',
                    border: '1.5px solid rgba(184, 212, 232, 0.85)',
                    boxShadow: '0 10px 30px rgba(107, 174, 214, 0.2)',
                    zIndex: 5,
                  }}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-blue-100">
                    <span className="text-[9px] font-sans-custom uppercase tracking-widest text-[#3a7ca5] font-bold">
                      A letter of appreciation
                    </span>
                    <span className="text-xs">🩵</span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-[#1c1c1c]">Dear Omar Salah,</p>
                    <p className="font-sans-custom text-[11px] text-[#555] mt-1">Tap to unfold letter...</p>
                  </div>
                </div>

                {/* Envelope Front Folds */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
                  style={{ zIndex: 10 }}
                >
                  {/* Left fold */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(135deg, #edf5fc 0%, #daedf8 100%)',
                      clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
                      borderRight: '1.5px solid rgba(162, 203, 230, 0.65)',
                    }}
                  />

                  {/* Right fold */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(225deg, #edf5fc 0%, #daedf8 100%)',
                      clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
                      borderLeft: '1.5px solid rgba(162, 203, 230, 0.65)',
                    }}
                  />

                  {/* Bottom fold */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(0deg, #e4f2fb 0%, #f5fafd 100%)',
                      clipPath: 'polygon(0% 100%, 50% 48%, 100% 100%)',
                      boxShadow: '0 -6px 20px rgba(107, 174, 214, 0.2)',
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: 'polygon(0% 100%, 50% 48%, 100% 100%)',
                      borderTop: '1.5px solid rgba(162, 203, 230, 0.65)',
                    }}
                  />
                </div>

                {/* Envelope Top Flap */}
                <div
                  className="absolute top-0 left-0 right-0 h-1/2 rounded-t-2xl pointer-events-none origin-top"
                  style={{
                    transformStyle: 'preserve-3d',
                    zIndex: 20,
                  }}
                >
                  <div
                    className="w-full h-full"
                    style={{
                      background: 'linear-gradient(180deg, #d3eaf7 0%, #e6f3fb 100%)',
                      clipPath: 'polygon(0% 0%, 50% 100%, 100% 0%)',
                    }}
                  />
                  <div
                    className="w-full h-full absolute inset-0"
                    style={{
                      clipPath: 'polygon(0% 0%, 50% 100%, 100% 0%)',
                      borderBottom: '2px solid rgba(150, 196, 226, 0.85)',
                    }}
                  />
                </div>

                {/* Wax Seal */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                  style={{ zIndex: 30 }}
                >
                  {/* Glowing Pulsing Ring */}
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 0, 0.6],
                    }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    className="absolute w-16 h-16 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(107,174,214,0.7) 0%, transparent 70%)',
                    }}
                  />

                  {/* Wax Seal Badge */}
                  <div
                    className="w-13 h-13 rounded-full flex items-center justify-center text-xl shadow-xl transition-transform hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, #5aa4d1 0%, #2f739c 100%)',
                      border: '2.5px solid #ffffff',
                      boxShadow: '0 6px 20px rgba(47, 115, 156, 0.45)',
                    }}
                  >
                    <span>🩵</span>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Call to Action Prompt */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-col items-center gap-2.5 text-center"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpen}
                  className="px-8 py-3.5 rounded-full flex items-center gap-2.5 font-sans-custom text-xs font-bold tracking-wider uppercase transition-all shadow-lg cursor-pointer text-white"
                  style={{
                    background: 'linear-gradient(135deg, #6baed6 0%, #3a7ca5 100%)',
                    boxShadow: '0 8px 25px rgba(107, 174, 214, 0.42)',
                  }}
                >
                  <span>Open Letter 💌</span>
                </motion.button>

                <p className="text-xs font-sans-custom" style={{ color: '#7a7a7a' }}>
                  Tap the envelope or notification to reveal your surprise
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Confetti Sparkle Burst when Opened */}
          {isOpen && (
            <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-40">
              {burstParticles.map((particle) => (
                <motion.span
                  key={particle.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.2 }}
                  animate={{
                    x: particle.x,
                    y: particle.y,
                    opacity: [1, 1, 0],
                    scale: particle.scale,
                  }}
                  transition={{
                    duration: 1,
                    delay: particle.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute inline-block text-xl"
                >
                  {particle.emoji}
                </motion.span>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
