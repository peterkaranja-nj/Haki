'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 60])

  return (
    <section ref={sectionRef} style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Background photo, with parallax and a directional gradient treatment */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
        <motion.img
          src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1920&q=80"
          alt=""
          aria-hidden
          style={{
            position: 'absolute', left: 0, right: 0, top: -80, bottom: -80,
            width: '100%', height: 'calc(100% + 160px)', objectFit: 'cover',
            filter: 'brightness(0.4) saturate(0.8)',
            y: bgY,
          }}
        />
        {/* Directional scrim: dark where the headline sits, easing off so the photo reads through on the right */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(10,16,22,0.95) 0%, rgba(10,16,22,0.85) 30%, rgba(10,16,22,0.55) 58%, rgba(10,16,22,0.25) 100%)' }} />
        {/* Bottom fade into the next section */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '30%', background: 'linear-gradient(to top, rgba(8,14,20,0.7), transparent)' }} />
        {/* Warm accent glow, blended into the photo rather than sitting flat on top */}
        <div style={{ position: 'absolute', top: '-8%', right: '-5%', width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,144,42,0.4), transparent 70%)', mixBlendMode: 'overlay' }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: 140, paddingBottom: 96 }}>
        <div style={{ maxWidth: 720 }}>
          {/* Eyebrow */}
          <motion.div
            className="eyebrow"
            style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            <span style={{ width: 28, height: 1, background: 'var(--color-amber)', display: 'inline-block' }} />
            Kenya Legal Rights Platform · Est. 2024
          </motion.div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(40px, 6vw, 72px)',
            fontWeight: 900, color: 'white', lineHeight: 1.08,
            letterSpacing: '-0.03em', marginBottom: 24,
          }}>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              >
                Not just for lawyers.
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
              >
                <span style={{
                  position: 'relative', display: 'inline-block',
                  backgroundImage: 'linear-gradient(90deg, #C8902A, #E8B04A)',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                }}>
                  For you.
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.95, ease: EASE }}
                    style={{
                      position: 'absolute', left: 0, right: 0, bottom: -4, height: 3,
                      background: 'linear-gradient(90deg, #C8902A, #E8B04A)', transformOrigin: 'left', borderRadius: 2,
                    }}
                  />
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            style={{ fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.75, maxWidth: 520, marginBottom: 36 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          >
            Plain-language legal guidance on housing, employment, and consumer protection, grounded in Kenyan law and available to every Kenyan.
          </motion.p>

          <motion.div
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
          >
            <Link href="/guides" className="btn btn-amber btn-lg">
              Browse rights guides <ArrowRight size={16} />
            </Link>
            <Link href="/ask" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.1)', color: 'white',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.25)',
              padding: '14px 24px', borderRadius: 8, fontSize: 15, fontWeight: 600,
              textDecoration: 'none', transition: 'all 0.2s ease',
            }}>
              Ask Haki AI
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
