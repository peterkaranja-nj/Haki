'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ArrowRight, FileText } from 'lucide-react'
import { HOUSING_GUIDE_SECTIONS, GUIDES } from '@/lib/data'

const guide = GUIDES.find(g => g.slug === 'eviction-tenancy')!

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const handler = () => {
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [ids])
  return active
}

export default function HousingGuidePage() {
  const sectionIds = HOUSING_GUIDE_SECTIONS.map(s => `section-${s.num}`)
  const active = useScrollSpy(sectionIds)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = contentRef.current?.querySelectorAll('.reveal')
    if (!els) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    els.forEach(e => obs.observe(e))
    return () => obs.disconnect()
  }, [])

  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64 }}>
      {/* Guide header */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '48px 0 32px' }}>
        <div className="container">
          <Link href="/guides" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-3)', textDecoration: 'none', marginBottom: 20, fontWeight: 500 }}>
            <ChevronLeft size={14} /> Back to guides
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: 'var(--color-amber)', background: 'var(--color-amber-light)', padding: '3px 9px', borderRadius: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              [RIGHTS GUIDE {guide.refCode}]
            </span>
          </div>

          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,52px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Eviction &amp; Tenancy Rights in Kenya
          </h1>
          <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.7, maxWidth: 600, marginBottom: 24 }}>
            A definitive procedural guide for tenants facing eviction or harassment. Based on the Landlord and Tenant (Shops, Hotels and Catering Establishments) Act and the Rent Restriction Act.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            {[['8 min read', '⏱'],['Updated March 2024','📅'],['Cap 301 & Cap 296','⚖️']].map(([label, icon]) => (
              <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Inter', sans-serif", fontSize: 11, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                <span>{icon}</span> {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Procedure code side label */}
      <div style={{ position: 'fixed', left: 24, top: '50%', transform: 'translateY(-50%) rotate(-90deg)', zIndex: 5, display: 'flex', alignItems: 'center', gap: 8 }} className="hidden-mobile">
        <div style={{ width: 32, height: 1, background: 'var(--color-border-dark)' }} />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, fontWeight: 600, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.15em', whiteSpace: 'nowrap' }}>
          PROCEDURE CODE
        </span>
      </div>

      <div className="container" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 48, alignItems: 'start' }}>

          {/* Main content */}
          <div ref={contentRef}>
            {HOUSING_GUIDE_SECTIONS.map((section, idx) => (
              <div
                key={section.num}
                id={`section-${section.num}`}
                className="guide-section reveal"
                style={{ scrollMarginTop: 100 }}
              >
                {/* Section number watermark */}
                <div className="section-watermark">{section.num}</div>

                {/* Section eyebrow */}
                <div className="section-number">
                  [{section.num}]
                </div>

                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 700, color: 'var(--color-ink)', marginBottom: 20, lineHeight: 1.2 }}>
                  {section.title}
                </h2>

                {section.content && (
                  <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.8, marginBottom: 24, background: 'var(--color-paper)', border: '1px solid var(--color-border)', borderRadius: 6, padding: 20 }}>
                    {section.content}
                  </p>
                )}

                {/* Info grid */}
                {section.infoGrid && (
                  <div className="info-grid" style={{ marginBottom: 24 }}>
                    {section.infoGrid.map(cell => (
                      <div key={cell.label} className="info-cell">
                        <div className="info-cell-label">{cell.label}</div>
                        <div className="info-cell-text">{cell.text}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Legal quote */}
                {section.quote && (
                  <div className="legal-quote">
                    <p>&ldquo;{section.quote.text.replace(/^"|"$/g, '')}&rdquo;</p>
                    <span className="legal-cite">{section.quote.cite}</span>
                  </div>
                )}

                {/* Steps */}
                {section.steps && (
                  <div style={{ display: 'grid', gridTemplateColumns: section.image ? '1fr 1fr' : '1fr', gap: 20, marginBottom: 24 }}>
                    <div style={{ background: 'var(--color-paper)', border: '1px solid var(--color-border)', borderRadius: 6, padding: 20 }}>
                      {section.steps.map((step, i) => (
                        <div key={i} className="procedure-step">
                          <div className="step-num">{String(i + 1).padStart(2, '0')}.</div>
                          <p style={{ fontSize: 14, color: 'var(--color-text-2)', lineHeight: 1.6 }}>{step}</p>
                        </div>
                      ))}
                    </div>
                    {section.image && (
                      <div style={{ position: 'relative', borderRadius: 6, overflow: 'hidden' }}>
                        <img src={section.image} alt={section.imageCaption} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(80%) brightness(0.85)' }} />
                        {section.imageCaption && (
                          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '8px 12px', background: 'rgba(15,25,35,0.8)' }}>
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{section.imageCaption}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Dark violation box */}
                {section.dark && section.violations && (
                  <div className="violation-box" style={{ marginBottom: 24 }}>
                    <div className="violation-title">Criminal Violations</div>
                    <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 20, lineHeight: 1.6 }}>
                      Any attempt to force a tenant out by rendering the premises uninhabitable is a criminal offense under the Rent Acts.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
                      {section.violations.map(v => (
                        <div key={v.title} className="violation-item">
                          <div className="violation-item-title">
                            <span>{v.icon}</span> {v.title}
                          </div>
                          <div className="violation-item-desc">{v.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notice box */}
                {section.notice && (
                  <div className="notice-box" style={{ marginBottom: 24, position: 'relative', overflow: 'hidden' }}>
                    {/* Watermark "ACTION" behind */}
                    <span style={{ position: 'absolute', right: -20, bottom: -20, fontFamily: "'Inter', sans-serif", fontSize: 80, fontWeight: 900, color: 'rgba(200,144,42,0.08)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>
                      ACTION
                    </span>
                    <div className="notice-box-label">{section.noticeLabel}</div>
                    <p style={{ fontSize: 14, color: 'var(--color-ink)', lineHeight: 1.7, position: 'relative' }}>
                      If your landlord cuts off utilities or blocks access, you must file an <strong>Affidavit of Complaint</strong> immediately at the nearest Rent Tribunal. This is a critical step for legal protection.
                    </p>
                    <Link href="/letters" className="btn btn-primary btn-sm" style={{ marginTop: 14, display: 'inline-flex', position: 'relative' }}>
                      Generate Complaint Letter →
                    </Link>
                  </div>
                )}
              </div>
            ))}

            {/* Bottom action cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 48, paddingTop: 48, borderTop: '1px solid var(--color-border)' }}>
              {[
                { title: 'Find a Registered Advocate', desc: 'Connect with vetted legal professionals specialised in Kenyan property law and the Rent Acts.', href: '/legal-aid' },
                { title: 'Legal Fees', desc: 'Calculate statutory legal fees for filing and representation at the Rent Tribunal.', href: '/ask' },
              ].map(card => (
                <Link key={card.title} href={card.href} style={{ textDecoration: 'none' }}>
                  <div className="card card-hover" style={{ padding: 20, height: '100%' }}>
                    <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Inter', sans-serif", color: 'var(--color-ink)', marginBottom: 8, lineHeight: 1.3 }}>{card.title}</div>
                    <p style={{ fontSize: 13, color: 'var(--color-text-2)', lineHeight: 1.6 }}>{card.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sticky sidebar: ToC */}
          <div style={{ position: 'sticky', top: 100 }} className="hidden-mobile">
            <div style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: 8, padding: 20, marginBottom: 16 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-3)', marginBottom: 14 }}>Contents</p>
              {HOUSING_GUIDE_SECTIONS.map(s => (
                <a key={s.num} href={`#section-${s.num}`} className={`toc-line ${active === `section-${s.num}` ? 'active' : ''}`}>
                  <div className="toc-dot" />
                  {s.title}
                </a>
              ))}
            </div>

            <Link href="/letters" className="btn btn-amber" style={{ width: '100%', justifyContent: 'center' }}>
              <FileText size={14} /> Generate letter
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
