import Link from 'next/link'
import { ChevronLeft, FileText } from 'lucide-react'

const SECTIONS = [
  {
    num: '01', title: 'Grounds for Valid Dismissal',
    content: 'Under the Employment Act 2007, an employer may only terminate employment for valid reasons related to the employee\'s capacity, conduct, or operational requirements of the employer.',
    infoGrid: [
      { label: 'Valid Grounds', text: 'Poor performance (after warnings), gross misconduct, incapacity, or genuine redundancy. Each requires a documented process.' },
      { label: 'Invalid Grounds', text: 'Pregnancy, union membership, filing a complaint against the employer, or political affiliation are never valid grounds.' },
    ],
    quote: { text: '"An employer shall not terminate a contract of service unfairly."', cite: 'Section 45(1), Employment Act 2007' },
  },
  {
    num: '02', title: 'Notice Requirements',
    content: 'An employee is entitled to notice or payment in lieu of notice before termination. The required notice period depends on how wages are calculated.',
    infoGrid: [
      { label: 'Monthly paid', text: 'Minimum 28 days\' written notice, or one month\'s salary in lieu of notice.' },
      { label: 'Weekly or daily paid', text: 'Minimum 7 days\' written notice, or equivalent pay in lieu.' },
    ],
  },
  {
    num: '03', title: 'Severance & Redundancy Pay',
    content: 'In cases of genuine redundancy, an employee is entitled to severance pay calculated as a minimum of 15 days\' pay for each completed year of service.',
    quote: { text: '"Where an employee is declared redundant, the employer shall pay severance allowance at the rate of not less than fifteen days\' pay for each completed year of service."', cite: 'Section 40(1)(g), Employment Act 2007' },
  },
  {
    num: '04', title: 'Filing a Complaint',
    content: 'If you believe you have been unfairly dismissed, you must file a claim at the Employment and Labour Relations Court (ELRC) within three years of dismissal.',
    steps: [
      'Obtain a Claim Form (Form ELRC 1) from any ELRC registry.',
      'File the claim with a copy of your employment contract and dismissal letter.',
      'The court will notify your employer and schedule a conciliation hearing.',
      'If conciliation fails, the matter proceeds to a full hearing.',
    ],
  },
]

export default function WorkGuidePage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64 }}>
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '48px 0 32px' }}>
        <div className="container">
          <Link href="/guides" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-3)', textDecoration: 'none', marginBottom: 20, fontWeight: 500 }}>
            <ChevronLeft size={14} /> Back to guides
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: '#059669', background: '#D1FAE5', padding: '3px 9px', borderRadius: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>[RIGHTS GUIDE #021]</span>
          </div>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,52px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Unfair Dismissal &amp; Redundancy in Kenya
          </h1>
          <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.7, maxWidth: 600 }}>
            Under the Employment Act 2007, employees have strong protections against arbitrary termination. Know your rights before, during, and after dismissal.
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
            <div style={{ marginTop: 40, padding: 24, background: 'var(--color-ink)', borderRadius: 8 }}>
              <h3 style={{ fontFamily: "'Inter', sans-serif", color: 'white', fontSize: 20, marginBottom: 8 }}>Ready to take action?</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 20 }}>Generate an unfair dismissal complaint letter grounded in the Employment Act 2007.</p>
              <Link href="/letters" className="btn btn-amber">Generate complaint letter →</Link>
            </div>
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
