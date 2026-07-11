import Link from 'next/link'
import { Phone, AlertTriangle } from 'lucide-react'

const EMERGENCY_CONTACTS = [
  { label: 'LSK Duty Lawyer Line', number: '+254 20 271 3765', desc: 'Free urgent legal help. Call if you are detained or facing immediate action.', available: '24 hours' },
  { label: 'Kituo cha Sheria', number: '+254 20 387 5787', desc: 'Legal aid and emergency tenant protection.', available: 'Mon–Fri 8am–5pm' },
  { label: 'Kenya Police Emergency', number: '999', desc: 'For threats to personal safety or illegal entry.', available: '24 hours' },
  { label: 'FIDA Kenya (Women)', number: '+254 20 271 3721', desc: 'Urgent legal help for women facing gender-based violence or rights violations.', available: 'Mon–Fri 8am–5pm' },
]

const SCENARIOS = [
  {
    title: 'Being evicted tonight?',
    steps: [
      'Call the LSK Duty Lawyer Line immediately: +254 20 271 3765',
      'Do not leave your home. Verbal eviction orders are not legal.',
      'Call Kituo cha Sheria for an emergency injunction.',
      'Document everything: photos, voice notes, written communications.',
    ],
  },
  {
    title: 'Landlord has cut your utilities?',
    steps: [
      'This is a criminal offense. Call Kenya Police: 999',
      'File an Affidavit of Complaint at the nearest Rent Tribunal tomorrow morning.',
      'Document: date, time, and method of disconnection.',
      'Use the Letter Generator to create a formal complaint.',
    ],
  },
  {
    title: 'Arrested or detained?',
    steps: [
      'You have the right to be informed of the reason for arrest.',
      'You have the right to remain silent. Do not sign anything.',
      'Demand to contact a lawyer. Call LSK: +254 20 271 3765',
      'You must be charged or released within 24 hours (48 for serious offences).',
    ],
  },
]

export default function EmergencyPage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64, minHeight: '100vh' }}>
      {/* Red banner header */}
      <div style={{ background: '#991B1B', padding: '48px 0 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <AlertTriangle size={24} color="#FCA5A5" />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700, color: '#FCA5A5', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Emergency Legal Help</span>
          </div>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,52px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', marginBottom: 12 }}>
            Need immediate legal help?
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', maxWidth: 520 }}>
            If you are facing an illegal eviction, have been arrested, or are in immediate danger, call the numbers below now.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 48, paddingBottom: 96 }}>
        {/* Emergency contacts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14, marginBottom: 56 }}>
          {EMERGENCY_CONTACTS.map(c => (
            <div key={c.label} style={{ background: 'white', border: '1.5px solid var(--color-border)', borderRadius: 8, padding: 24 }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>{c.available}</div>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 6 }}>{c.label}</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-2)', lineHeight: 1.6, marginBottom: 16 }}>{c.desc}</p>
              <a href={`tel:${c.number}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: 7, background: '#991B1B' }}>
                <Phone size={14} /> {c.number}
              </a>
            </div>
          ))}
        </div>

        {/* Scenario guides */}
        <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 24 }}>Step-by-step: what to do right now</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {SCENARIOS.map(s => (
            <div key={s.title} className="card" style={{ padding: 28 }}>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 16 }}>{s.title}</h3>
              {s.steps.map((step, i) => (
                <div key={i} className="procedure-step">
                  <div className="step-num">{String(i+1).padStart(2,'0')}.</div>
                  <p style={{ fontSize: 14, color: 'var(--color-text-2)', lineHeight: 1.6 }}>{step}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom link */}
        <div style={{ marginTop: 40, padding: 24, background: 'var(--color-paper)', border: '1px solid var(--color-border)', borderRadius: 8 }}>
          <p style={{ fontSize: 14, color: 'var(--color-text-2)', marginBottom: 16 }}>
            Not an emergency? Browse our full rights guides or use Ask Haki for general legal questions.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/guides" className="btn btn-primary">Browse rights guides</Link>
            <Link href="/ask" className="btn btn-ghost">Ask Haki AI</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
