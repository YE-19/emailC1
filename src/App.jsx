import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import NavBar from './components/NavBar'
import HeroSection from './sections/HeroSection'
import RemembranceSection from './sections/RemembranceSection'
import MandateSection from './sections/MandateSection'
import LearnedSection from './sections/LearnedSection'
import MomentsSection from './sections/MomentsSection'
import DontKnowSection from './sections/DontKnowSection'
import NextChapterSection from './sections/NextChapterSection'
import ClosingSection from './sections/ClosingSection'
import EnvelopeIntro from './components/EnvelopeIntro'

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [opened])

  return (
    <>
      {!opened && <EnvelopeIntro onOpen={() => setOpened(true)} />}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{
          opacity: opened ? 1 : 0,
          y: opened ? 0 : 15,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen"
        style={{
          pointerEvents: opened ? 'auto' : 'none',
          visibility: opened ? 'visible' : 'hidden',
        }}
      >
        <NavBar />
        <main>
          <HeroSection />
          <RemembranceSection />
          <MandateSection />
          <LearnedSection />
          <MomentsSection />
          <DontKnowSection />
          <NextChapterSection />
          <ClosingSection />
        </main>
      </motion.div>
    </>
  )
}
