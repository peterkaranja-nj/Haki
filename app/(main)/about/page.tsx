import Link from 'next/link'
import { Scale, Shield, BookOpen, Users } from 'lucide-react'

const PILLARS = [
  { icon: Scale, title: 'Grounded in law', desc: 'Every guide cites the specific Kenyan Act, section, and year. No generalisations, no borrowed foreign law.' },
  { icon: Shield, title: 'Reviewed by advocates', desc: 'All content is reviewed quarterly by advocates registered with the Law Society of Kenya.' },
  { icon: BookOpen, title: 'Plain language only', desc: 'Legal jargon is translated into the language ordinary Kenyans use every day. If you can\'t understand it, we haven\'t done our job.' },
  { icon: Users, title: 'Free, always', desc: 'Haki will always be free for individual Kenyans. We are funded by civil society grants and institutional partners.' },
]

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ position: 'relative', overflow: 'hidden', padding: '80px 0 72px' }}>
        <img src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1600&q=70" alt="" aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.18) saturate(0.5)' }} />
        <div style={{ position: 'relative' }}>
          <div className="container">
            <span className="eyebrow" style={{ display: 'block', marginBottom: 16 }}>Our mission</span>
            <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', maxWidth: 640 }}>
              Legal knowledge is power.<br /><em style={{ color: 'var(--color-amber)' }}>Everyone deserves it.</em>
            </h1>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 72, paddingBottom: 96 }}>
        {/* Mission */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, marginBottom: 80, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(24px,3vw,36px)', fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.25, marginBottom: 20 }}>
              Why Haki exists
            </h2>
            <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.8, marginBottom: 16 }}>
              Most Kenyans are unaware of the legal protections they already have. A tenant facing illegal eviction, a worker dismissed without cause, a consumer sold a defective product: each of these people has a right. Most of them don&apos;t know it.
            </p>
            <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.8 }}>
              Haki was built to change that. Not by replacing lawyers, but by ensuring that when you walk into a lawyer&apos;s office, or a tribunal, or simply sit down to write a demand letter, you know exactly what the law says on your side.
            </p>
          </div>
          <div style={{ background: 'var(--color-ink)', borderRadius: 12, padding: 32, color: 'white' }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 48, fontWeight: 900, lineHeight: 1, color: 'var(--color-amber)', marginBottom: 8 }}>47</div>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', marginBottom: 24 }}>Kenyan laws and regulations cited across our guides</p>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 48, fontWeight: 900, lineHeight: 1, color: 'var(--color-amber)', marginBottom: 8 }}>12K+</div>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', marginBottom: 24 }}>Kenyans who have used Haki guides since launch</p>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 48, fontWeight: 900, lineHeight: 1, color: 'var(--color-amber)', marginBottom: 8 }}>Free</div>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)' }}>Always, for every Kenyan</p>
          </div>
        </div>

        {/* How we work */}
        <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 24 }}>How we work</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 64 }}>
          {PILLARS.map(p => {
            const Icon = p.icon
            return (
              <div key={p.title} style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: 8, padding: 24 }}>
                <div style={{ width: 40, height: 40, background: 'var(--color-amber-light)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={20} color="var(--color-amber-dark)" />
                </div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--color-text-2)', lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Legal disclaimer */}
        <div style={{ background: 'var(--color-paper)', border: '1px solid var(--color-border)', borderRadius: 8, padding: 28 }}>
          <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 12 }}>Legal disclaimer</h3>
          <p style={{ fontSize: 14, color: 'var(--color-text-2)', lineHeight: 1.8 }}>
            Haki provides general legal information based on published Kenyan law. This is not legal advice and does not create a lawyer-client relationship. For advice specific to your situation, consult an advocate registered with the Law Society of Kenya. Use of this site constitutes acceptance of our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  )
}
