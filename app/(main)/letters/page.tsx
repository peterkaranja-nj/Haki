'use client'
import { useState } from 'react'
import { Download, FileText, ChevronRight } from 'lucide-react'
import { LETTER_TEMPLATES } from '@/lib/data'

export default function LettersPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [values, setValues] = useState<Record<string, string>>({})
  const [step, setStep] = useState<'pick' | 'fill' | 'preview'>('pick')

  const template = LETTER_TEMPLATES.find(t => t.id === selectedTemplate)
  const today = new Date().toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' })

  const getValue = (id: string) => values[id] || ''

  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '40px 0 32px' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Legal letter generator</span>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Generate a Legal Letter
          </h1>
          <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.7, maxWidth: 540 }}>
            Answer a few questions. We generate a professional letter grounded in Kenyan law, ready to print and send.
          </p>
        </div>
      </div>

      {/* Progress */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '12px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {[['1','Pick template'],['2','Fill details'],['3','Preview & download']].map(([n,label], i) => {
            const stepMap = ['pick','fill','preview']
            const active = step === stepMap[i]
            const done = stepMap.indexOf(step) > i
            return (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: done ? 'var(--color-amber)' : active ? 'var(--color-ink)' : 'var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, color: done || active ? 'white' : 'var(--color-text-3)' }}>{done ? '✓' : n}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: active ? 600 : 400, color: active ? 'var(--color-ink)' : 'var(--color-text-3)' }}>{label}</span>
                {i < 2 && <ChevronRight size={12} color="var(--color-border-dark)" />}
              </div>
            )
          })}
        </div>
      </div>

      <div className="container" style={{ paddingTop: 48, paddingBottom: 96 }}>

        {/* Step 1: Pick template */}
        {step === 'pick' && (
          <div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 24, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 28 }}>What type of letter do you need?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {LETTER_TEMPLATES.map(t => (
                <button key={t.id} onClick={() => { setSelectedTemplate(t.id); setStep('fill') }} style={{
                  textAlign: 'left', padding: 24,
                  background: selectedTemplate === t.id ? 'var(--color-ink)' : 'white',
                  border: `1.5px solid ${selectedTemplate === t.id ? 'var(--color-ink)' : 'var(--color-border)'}`,
                  borderRadius: 8, cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { const el = e.currentTarget; if (selectedTemplate !== t.id) { el.style.borderColor = 'var(--color-ink)'; el.style.transform = 'translateY(-2px)' } }}
                  onMouseLeave={e => { const el = e.currentTarget; if (selectedTemplate !== t.id) { el.style.borderColor = 'var(--color-border)'; el.style.transform = 'none' } }}
                >
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: 'uppercase', letterSpacing: '0.08em', color: selectedTemplate === t.id ? 'var(--color-amber)' : 'var(--color-amber-dark)', marginBottom: 10 }}>{t.pillar}</span>
                  <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 700, color: selectedTemplate === t.id ? 'white' : 'var(--color-ink)', marginBottom: 8 }}>{t.name}</h3>
                  <p style={{ fontSize: 13, color: selectedTemplate === t.id ? 'rgba(255,255,255,0.65)' : 'var(--color-text-2)', lineHeight: 1.6 }}>{t.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Fill details */}
        {step === 'fill' && template && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
                <button onClick={() => setStep('pick')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-3)', fontSize: 13 }}>← Back</button>
                <span style={{ color: 'var(--color-border-dark)' }}>·</span>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--color-ink)' }}>{template.name}</h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {template.fields.map(field => (
                  <div key={field.id}>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-2)', marginBottom: 8 }}>
                      {field.label} {field.required && <span style={{ color: 'var(--color-amber)' }}>*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea className="input" rows={4} placeholder={field.placeholder} value={getValue(field.id)} onChange={e => setValues(v => ({...v, [field.id]: e.target.value}))} style={{ resize: 'vertical' }} />
                    ) : field.type === 'select' ? (
                      <select className="input" value={getValue(field.id)} onChange={e => setValues(v => ({...v, [field.id]: e.target.value}))}>
                        <option value="">Select…</option>
                        {field.options?.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input type={field.type} className="input" placeholder={field.placeholder} value={getValue(field.id)} onChange={e => setValues(v => ({...v, [field.id]: e.target.value}))} />
                    )}
                  </div>
                ))}
              </div>

              <button onClick={() => setStep('preview')} className="btn btn-primary" style={{ marginTop: 28, gap: 8 }}>
                <FileText size={15} /> Preview letter
              </button>
            </div>

            {/* Mini preview */}
            <div style={{ position: 'sticky', top: 100 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-3)', marginBottom: 12 }}>Live preview</p>
              <div className="paper-card" style={{ padding: '28px 28px 28px 68px', background: 'white', transform: 'scale(0.85)', transformOrigin: 'top left', width: '117%', opacity: 0.85 }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: 'var(--color-text-3)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.08em' }}>HAKI LEGAL · {template.pillar.toUpperCase()} RIGHTS</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 4 }}>{template.name}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-3)', marginBottom: 20 }}>Date: {today}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-2)', lineHeight: 1.7 }}>
                  {getValue('tenant_name') || getValue('employee_name') || getValue('buyer_name') || '[Your name]'}<br />
                  {getValue('property_address') || '[Address]'}<br /><br />
                  To: {getValue('landlord_name') || getValue('employer_name') || getValue('seller_name') || '[Recipient]'}<br /><br />
                  <strong>Re: {template.name}</strong><br /><br />
                  I write to formally notify you…
                </div>
                <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px dashed var(--color-border)', fontSize: 9, color: 'var(--color-text-3)', fontFamily: "'Inter', sans-serif" }}>
                  GENERATED BY HAKI LEGAL · haki.ke · {new Date().getFullYear()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Preview */}
        {step === 'preview' && template && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => setStep('fill')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-3)', fontSize: 13 }}>← Edit details</button>
                <span style={{ color: 'var(--color-border-dark)' }}>·</span>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--color-ink)' }}>Letter Preview</h2>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-primary" style={{ gap: 7 }}>
                  <Download size={14} /> Download PDF
                </button>
                <button className="btn btn-ghost" style={{ gap: 7 }}>Copy text</button>
              </div>
            </div>

            {/* Full A4 preview */}
            <div style={{ maxWidth: 720, margin: '0 auto' }}>
              <div className="paper-card" style={{ padding: '64px 72px', background: 'white', position: 'relative' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 48 }}>
                  <div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 700, color: 'var(--color-ink)', letterSpacing: '0.05em' }}>HAKI LEGAL</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: 'var(--color-amber-dark)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{template.pillar} Rights · Kenya</div>
                  </div>
                  <div style={{ textAlign: 'right', fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'var(--color-text-3)' }}>
                    <div>Ref: HAK-{Math.floor(Math.random() * 9000 + 1000)}</div>
                    <div>{today}</div>
                  </div>
                </div>

                {/* Sender */}
                <div style={{ marginBottom: 32, fontSize: 14, lineHeight: 1.8, color: 'var(--color-text)' }}>
                  <strong>{getValue('tenant_name') || getValue('employee_name') || getValue('buyer_name') || '[Your full name]'}</strong><br />
                  {getValue('property_address') || '[Your address]'}<br />
                  Nairobi, Kenya
                </div>

                {/* Recipient */}
                <div style={{ marginBottom: 32, fontSize: 14, lineHeight: 1.8, color: 'var(--color-text)' }}>
                  {getValue('landlord_name') || getValue('employer_name') || getValue('seller_name') || '[Recipient name]'}<br />
                  [Recipient address]
                </div>

                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
                  Re: {template.name}
                </h3>

                <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--color-text)', marginBottom: 24 }}>
                  <p style={{ marginBottom: 16 }}>I write to formally notify you of the following matter, which falls under the jurisdiction of Kenyan law as outlined below.</p>
                  {getValue('grounds') || getValue('reason_given') || getValue('defect') ? (
                    <p style={{ marginBottom: 16 }}>The specific circumstances are as follows: {getValue('grounds') || getValue('reason_given') || getValue('defect')}</p>
                  ) : null}
                  <p style={{ marginBottom: 16 }}>Under the applicable Kenyan law, I am entitled to remedy this situation within <strong>14 days</strong> of the date of this letter.</p>
                  <p>I trust this matter will be resolved promptly. Should you fail to respond, I will have no alternative but to pursue this matter through the appropriate legal channels, including the relevant tribunal or court.</p>
                </div>

                <div style={{ marginTop: 40 }}>
                  <p style={{ fontSize: 14, color: 'var(--color-text)', marginBottom: 32 }}>Yours faithfully,</p>
                  <div style={{ width: 180, height: 1, background: 'var(--color-border-dark)', marginBottom: 4 }} />
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-ink)' }}>{getValue('tenant_name') || getValue('employee_name') || getValue('buyer_name') || '[Your name]'}</p>
                </div>

                <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--color-border)' }}>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', lineHeight: 1.7 }}>
                    Generated by Haki Legal · haki.ke · This letter constitutes general legal correspondence. For complex disputes, consult a certified advocate registered with the Law Society of Kenya.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
