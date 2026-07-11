import Link from 'next/link'
import { ChevronLeft, FileText } from 'lucide-react'

const SECTIONS = [
  {
    num: '01', title: 'Right to a Refund, Repair or Replacement',
    content: 'Under the Consumer Protection Act 2012, every consumer has the right to receive goods that are safe, of good quality, and match the description provided at point of sale.',
    infoGrid: [
      { label: 'Refund timeline', text: 'A business must process a refund within 30 days of receiving the returned goods, unless otherwise agreed in writing.' },
      { label: 'Burden of proof', text: 'Within 6 months of purchase, the seller must prove the goods were not defective. After 6 months, the burden shifts to the consumer.' },
    ],
    quote: { text: '"Every consumer has a right to goods or services that are reasonably suitable for the purposes for which they are generally intended."', cite: 'Section 27, Consumer Protection Act 2012' },
  },
  {
    num: '02', title: 'Warranty & Guarantee Rights',
    content: 'A manufacturer\'s warranty is a legally binding promise. If a business refuses to honour a written warranty, they are in breach of contract and you can file a complaint with the Competition Authority of Kenya.',
    infoGrid: [
      { label: 'Statutory warranty', text: 'Goods must be free from defects for a reasonable period, regardless of whether a written warranty was provided.' },
      { label: 'Extended warranties', text: 'Additional warranties sold at point of sale are contracts. Read all terms before purchasing.' },
    ],
  },
  {
    num: '03', title: 'Digital Credit & Mobile Loans',
    content: 'The Central Bank of Kenya regulates all digital credit providers (DCPs). You have the right to clear disclosure of all fees, interest rates, and repayment terms before accepting any loan.',
    infoGrid: [
      { label: 'CRB listing', text: 'A DCP must notify you before listing you with a Credit Reference Bureau. You have the right to dispute inaccurate listings.' },
      { label: 'Complaint channel', text: 'File complaints against M-Shwari, Tala, Branch, and similar platforms directly with the CBK Consumer Protection Department.' },
    ],
    quote: { text: '"No digital credit provider shall employ abusive, unfair, deceptive, or fraudulent practices in the collection of a loan."', cite: 'CBK Digital Credit Providers Regulations 2022' },
  },
  {
    num: '04', title: 'Filing a Complaint',
    steps: [
      'Contact the business directly in writing (use our Letter Generator).',
      'If unresolved within 14 days, file a complaint with the Competition Authority of Kenya (CAK).',
      'For utility companies, file with the relevant sector regulator (EPRA for electricity, WASREB for water).',
      'For financial products, escalate to the Central Bank of Kenya or the Insurance Regulatory Authority.',
    ],
  },
]

export default function ConsumerGuidePage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64 }}>
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '48px 0 32px' }}>
        <div className="container">
          <Link href="/guides" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-3)', textDecoration: 'none', marginBottom: 20, fontWeight: 500 }}>
            <ChevronLeft size={14} /> Back to guides
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: '#DC2626', background: '#FEE2E2', padding: '3px 9px', borderRadius: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>[RIGHTS GUIDE #031]</span>
          </div>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,52px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Consumer Rights &amp; Protection in Kenya
          </h1>
          <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.7, maxWidth: 600 }}>
            Refunds, warranties, digital loans, and utility disputes: your full rights under the Consumer Protection Act 2012 and CBK regulations.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 48 }}>
          <div>
            {SECTIONS.map(section => (
              <div key={section.num} className="guide-section">
                <div className="section-watermark">{section.num}</div>
                <div className="section-number">[{section.num}]</div>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 700, color: 'var(--color-ink)', marginBottom: 20, lineHeight: 1.2 }}>{section.title}</h2>
                {section.content && (
                  <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.8, marginBottom: 24, background: 'var(--color-paper)', border: '1px solid var(--color-border)', borderRadius: 6, padding: 20 }}>{section.content}</p>
                )}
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
                {section.quote && (
                  <div className="legal-quote">
                    <p>&ldquo;{section.quote.text.replace(/^"|"$/g,'')}&rdquo;</p>
                    <span className="legal-cite">{section.quote.cite}</span>
                  </div>
                )}
                {section.steps && (
                  <div style={{ background: 'var(--color-paper)', border: '1px solid var(--color-border)', borderRadius: 6, padding: 20 }}>
                    {section.steps.map((step, i) => (
                      <div key={i} className="procedure-step">
                        <div className="step-num">{String(i+1).padStart(2,'0')}.</div>
                        <p style={{ fontSize: 14, color: 'var(--color-text-2)', lineHeight: 1.6 }}>{step}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ position: 'sticky', top: 100 }}>
            <div style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: 8, padding: 20, marginBottom: 14 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-3)', marginBottom: 14 }}>Contents</p>
              {SECTIONS.map(s => (
                <a key={s.num} href={`#section-${s.num}`} className="toc-line"><div className="toc-dot" />{s.title}</a>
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
