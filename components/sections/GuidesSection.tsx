'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Clock, ArrowRight } from 'lucide-react'
import { GUIDES } from '@/lib/data'
import { pillarLabel, pillarColor, pillarBg } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

export function GuidesSection() {
  return (
    <section style={{ padding: '96px 0', background: 'white' }}>
      <div className="container">
        <motion.div
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 56, flexWrap: 'wrap' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div>
            <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Rights guides</span>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Everything you need to<br />know about your rights
            </h2>
          </div>
          <Link href="/guides" className="btn btn-outline" style={{ flexShrink: 0 }}>
            All guides <ArrowRight size={14} />
          </Link>
        </motion.div>

        <motion.div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {GUIDES.map(guide => (
            <motion.div key={guide.id} variants={item}>
              <Link href={`/guides/${guide.pillar}`} style={{ textDecoration: 'none' }}>
                <div className="card card-hover" style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 28 }}>
                  {/* Ref code */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10, fontWeight: 600,
                      color: pillarColor(guide.pillar),
                      background: pillarBg(guide.pillar),
                      padding: '3px 8px', borderRadius: 2,
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                    }}>{pillarLabel(guide.pillar)}</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'var(--color-text-3)' }}>{guide.refCode}</span>
                  </div>

                  <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.3, marginBottom: 10 }}>
                    {guide.title}
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--color-text-2)', lineHeight: 1.65, flex: 1, marginBottom: 20 }}>
                    {guide.subtitle}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 18 }}>
                    {guide.tags.slice(0, 3).map(tag => (
                      <span key={tag} style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'var(--color-text-3)', background: 'var(--color-paper)', border: '1px solid var(--color-border)', padding: '2px 7px', borderRadius: 2 }}>{tag}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--color-text-3)' }}>
                      <Clock size={12} /> {guide.readTime} read
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-amber)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      Read guide <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
