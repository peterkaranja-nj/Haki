import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import { GUIDES } from '@/lib/data'
import { pillarLabel, pillarColor, pillarBg } from '@/lib/utils'

const PILLARS = [
  { id: 'housing', title: 'Housing Rights', icon: '🏠', desc: 'Eviction, rent, deposits, repairs. What your landlord can and cannot do.', href: '/guides/housing', law: 'Landlord & Tenant Act (Cap 301)' },
  { id: 'work',    title: 'Worker Rights',  icon: '💼', desc: 'Dismissal, wages, leave, redundancy. Your rights under the Employment Act.', href: '/guides/work', law: 'Employment Act 2007' },
  { id: 'consumer',title: 'Consumer Rights',icon: '🛒', desc: 'Refunds, warranties, digital loans. The Consumer Protection Act explained.', href: '/guides/consumer', law: 'Consumer Protection Act 2012' },
]

export default function GuidesPage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64 }}>
      {/* Header */}
      <div style={{ background: 'var(--color-ink)', padding: '72px 0 64px' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 16 }}>Rights library</span>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', marginBottom: 16 }}>
            Know the law.<br /><em style={{ color: 'var(--color-amber)' }}>Enforce your rights.</em>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', maxWidth: 520 }}>
            All guides are written in plain language, grounded in current Kenyan legislation, and reviewed by qualified advocates.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 64, paddingBottom: 96 }}>
        {/* Pillar nav */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 64 }}>
          {PILLARS.map(p => (
            <Link key={p.id} href={p.href} style={{ textDecoration: 'none' }}>
              <div className="card card-hover" style={{ padding: 28 }}>
                <span style={{ fontSize: 32, display: 'block', marginBottom: 14 }}>{p.icon}</span>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8 }}>{p.title}</h2>
                <p style={{ fontSize: 13, color: 'var(--color-text-2)', lineHeight: 1.65, marginBottom: 16 }}>{p.desc}</p>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'var(--color-text-3)', display: 'block', marginBottom: 16 }}>{p.law}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600, color: 'var(--color-amber)' }}>
                  Read guides <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* All guides */}
        {['housing','work','consumer'].map(pillar => {
          const pillarGuides = GUIDES.filter(g => g.pillar === pillar)
          const pil = PILLARS.find(p => p.id === pillar)!
          return (
            <div key={pillar} style={{ marginBottom: 56 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                <span>{pil.icon}</span>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--color-ink)' }}>{pil.title}</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
                {pillarGuides.map(g => (
                  <Link key={g.id} href={`/guides/${g.pillar}`} style={{ textDecoration: 'none' }}>
                    <div className="card card-hover" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: pillarColor(g.pillar), background: pillarBg(g.pillar), padding: '2px 7px', borderRadius: 2, textTransform: 'uppercase' }}>{g.refCode}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--color-text-3)' }}><Clock size={10} /> {g.readTime}</span>
                      </div>
                      <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.3 }}>{g.title}</h4>
                      <p style={{ fontSize: 12, color: 'var(--color-text-2)', lineHeight: 1.6 }}>{g.subtitle}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
