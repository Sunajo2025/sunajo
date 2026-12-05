'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTopButton() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const reducedMotion = useReducedMotion()

  const SCROLL_THRESHOLD = 300 

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight
    
    const progress = documentHeight > 0 
      ? Math.min((currentScrollY / documentHeight) * 100, 100) 
      : 0
      
    setScrollProgress(progress)
    setIsVisible(currentScrollY > SCROLL_THRESHOLD)
  }, [])

  useEffect(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  const radius = 26
  const strokeWidth = 3
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - scrollProgress / 100)

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          className="scroll-to-top"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <svg className="scroll-to-top-ring" viewBox="0 0 56 56" aria-hidden="true" fill="none">
            <circle className="scroll-to-top-track" cx="28" cy="28" r={radius} strokeWidth={strokeWidth} />
            <circle
              className="scroll-to-top-progress"
              cx="28"
              cy="28"
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              opacity={scrollProgress > 0 ? 1 : 0}
            />
          </svg>
          <span className="scroll-to-top-icon" aria-hidden="true"><ArrowUp size={19} /></span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
