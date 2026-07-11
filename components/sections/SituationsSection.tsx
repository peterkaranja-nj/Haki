'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useSpring } from 'framer-motion'
import { ArrowRight, Home, Briefcase, ShoppingBag } from 'lucide-react'
import { SITUATION_CARDS } from '@/lib/data'

const EASE = [0.22, 1, 0.36, 1] as const
const PILLAR_ICON = { housing: Home, work: Briefcase, consumer: ShoppingBag } as const
// RGB triplets matching lib/utils.ts pillarColor(), used to tint each card's background image per pillar
const PILLAR_RGB = { housing: '37,99,235', work: '5,150,105', consumer: '220,38,38' } as const

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

// One distinct, theme-appropriate photo per pillar (the hero photo is reserved for the Hero section only)
const PILLAR_IMAGE = {
  housing: 'https://images.unsplash.com/photo-1757970326337-95d7cca56fa1?w=800&q=80',
  work: 'https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?w=800&q=80',
  consumer: 'https://images.unsplash.com/photo-1760565030786-91526dff426c?w=800&q=80',
} as const

function SituationCard({ card }: { card: (typeof SITUATION_CARDS)[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useSpring(0, { stiffness: 300, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 300, damping: 22 })
  const Icon = PILLAR_ICON[card.pillar as keyof typeof PILLAR_ICON]
  const rgb = PILLAR_RGB[card.pillar as keyof typeof PILLAR_RGB]
  const image = PILLAR_IMAGE[card.pillar as keyof typeof PILLAR_IMAGE]

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 10)
    rotateX.set(py * -10)
  }
  const handleLeave = () => { rotateX.set(0); rotateY.set(0) }

  return (
    <Link href={card.href} style={{ textDecoration: 'none', display: 'block', perspective: 900 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.25 }}
        style={{
          rotateX, rotateY, transformStyle: 'preserve-3d',
          position: 'relative', overflow: 'hidden', borderRadius: 20,
          minHeight: 260, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: 24, cursor: 'pointer', boxShadow: 'var(--shadow-md)',
        }}
      >
        <img
          src={image}
          alt=""
          aria-hidden
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.7) brightness(0.75)' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to top, rgba(${rgb},0.92) 0%, rgba(${rgb},0.55) 45%, rgba(15,25,35,0.35) 100%)`,
        }} />
        <div style={{
          position: 'relative', width: 44, height: 44, borderRadius: 14,
          background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 14, transform: 'translateZ(24px)',
        }}>
          <Icon size={21} color="white" strokeWidth={2} />
        </div>
        <p style={{ position: 'relative', fontSize: 17, fontWeight: 700, color: 'white', lineHeight: 1.35, marginBottom: 6, letterSpacing: '-0.01em', transform: 'translateZ(16px)' }}>
          {card.situation}
        </p>
        <p style={{ position: 'relative', fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>{card.sub}</p>
        <div style={{ position: 'relative', marginTop: 14, display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: 'white' }}>
          Read guide <ArrowRight size={12} />
        </div>
      </motion.div>
    </Link>
  )
}

export function SituationsSection() {
  return (
    <section style={{ padding: '88px 0 96px', background: 'var(--color-cream)' }}>
      <div className="container">
        <motion.div
          style={{ textAlign: 'center', marginBottom: 48 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Where do you start?</span>
          <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            Find your situation
          </h2>
        </motion.div>

        <motion.div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {SITUATION_CARDS.map(card => (
            <motion.div key={card.id} variants={item}>
              <SituationCard card={card} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
