'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Sparkles, FileText, MapPin } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

const TOOLS = [
  {
    icon: Sparkles, title: 'Ask Haki AI',
    desc: 'Describe your situation in plain language. Get an answer grounded in Kenyan law with every statute cited.',
    href: '/ask', label: 'Ask a question',
  },
  {
    icon: FileText, title: 'Letter Generator',
    desc: 'Generate a professional legal letter: a demand for refund, eviction dispute, or unfair dismissal complaint.',
    href: '/letters', label: 'Generate a letter',
  },
  {
    icon: MapPin, title: 'Find Legal Aid',
    desc: 'Verified free and subsidised legal aid organisations across Kenya, filtered by county and case type.',
    href: '/legal-aid', label: 'Find help near you',
  },
]

const STATS = [
  { value: '47', label: 'Laws & acts cited' },
  { value: '12K+', label: 'Kenyans helped' },
  { value: 'Free', label: 'Always, for all' },
  { value: '2024', label: 'Laws up to date' },
]

function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const initialMatch = value.match(/^(\d+)(.*)$/)
  const [display, setDisplay] = useState(initialMatch ? `0${initialMatch[2]}` : value)

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/)
    if (!inView || !match) return
    const target = parseInt(match[1], 10)
    const suffix = match[2]
    const duration = 1000
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(`${Math.round(eased * target)}${suffix}`)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <div ref={ref} style={{ fontFamily: "'Inter', sans-serif", fontSize: 32, fontWeight: 900, color: 'white', letterSpacing: '-0.02em', lineHeight: 1 }}>
      {display}
    </div>
  )
}

export function ToolsSection() {
  return (
    <>
      {/* Stats bar */}
      <div style={{ background: 'var(--color-ink)', padding: '32px 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 0, justifyContent: 'space-between' }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{ textAlign: 'center', padding: '8px 24px', flex: 1, borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
              <AnimatedStat value={s.value} />
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <section style={{ padding: '96px 0', background: 'var(--color-paper)' }}>
        <div className="container">
          <motion.div
            style={{ textAlign: 'center', marginBottom: 56 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Free legal tools</span>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Built to turn knowledge<br />into action
            </h2>
          </motion.div>

          <motion.div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {TOOLS.map(tool => (
              <motion.div key={tool.title} className="card" style={{ padding: 28 }} variants={item} whileHover={{ y: -4 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: 'var(--color-ink)', color: 'var(--color-amber)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <tool.icon size={22} strokeWidth={2} />
                </div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 10 }}>{tool.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--color-text-2)', lineHeight: 1.7, marginBottom: 24 }}>{tool.desc}</p>
                <Link href={tool.href} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--color-amber)', textDecoration: 'none' }}>
                  {tool.label} <ArrowRight size={13} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Disclaimer banner */}
      <div style={{ background: 'var(--color-amber-light)', borderTop: '1px solid rgba(200,144,42,0.3)', borderBottom: '1px solid rgba(200,144,42,0.3)', padding: '16px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <p style={{ fontSize: 13, color: 'var(--color-amber-dark)', lineHeight: 1.6, maxWidth: 680 }}>
            <strong>Legal disclaimer:</strong> Haki provides general legal information based on Kenyan law. This is not legal advice. For your specific legal situation, consult a certified Kenyan advocate.
          </p>
          <Link href="/about" style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-amber-dark)', textDecoration: 'none', whiteSpace: 'nowrap' }}>Learn more →</Link>
        </div>
      </div>
    </>
  )
}
