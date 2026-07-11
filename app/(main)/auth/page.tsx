'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Phone, ArrowRight, Shield } from 'lucide-react'

export default function AuthPage() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['','','','','',''])

  const handleOtp = (val: string, i: number) => {
    const next = [...otp]; next[i] = val.slice(-1); setOtp(next)
    if (val && i < 5) (document.getElementById(`otp-${i+1}`) as HTMLInputElement)?.focus()
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
      {/* Left: image */}
      <div style={{ position: 'relative', minHeight: 300 }}>
        <img src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=900&q=80" alt="" aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.25) saturate(0.5)' }} />
        <div style={{ position: 'relative', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', minHeight: 400 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 20 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 24, fontWeight: 900, color: 'white', letterSpacing: '-0.02em' }}>HAKI</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'var(--color-amber)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>legal</span>
          </div>
          <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 700, color: 'white', marginBottom: 12, lineHeight: 1.3 }}>
            Save your guides.<br />Track your cases.
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
            Create an account to save your legal letters, bookmark guides, and track the progress of your disputes.
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, background: 'white' }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8 }}>
            {step === 'phone' ? 'Sign in to Haki' : 'Enter your code'}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--color-text-2)', marginBottom: 32, lineHeight: 1.6 }}>
            {step === 'phone' ? 'No email required. Phone verification only.' : `We sent a 6-digit code to +254${phone}`}
          </p>

          {step === 'phone' && (
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-2)', marginBottom: 8 }}>Phone number</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <div style={{ background: 'var(--color-paper)', border: '1.5px solid var(--color-border)', borderRadius: 4, padding: '10px 14px', fontSize: 14, fontWeight: 600, color: 'var(--color-text)', flexShrink: 0 }}>🇰🇪 +254</div>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="700 000 000" className="input" style={{ flex: 1 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', background: 'var(--color-amber-light)', border: '1px solid rgba(200,144,42,0.3)', borderRadius: 4, marginBottom: 20 }}>
                <Shield size={15} color="var(--color-amber-dark)" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: 'var(--color-amber-dark)', lineHeight: 1.5 }}>Your number is stored securely and never shared. Used only for account verification.</p>
              </div>
              <button onClick={() => phone.length >= 9 && setStep('otp')} disabled={phone.length < 9} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: 8, opacity: phone.length >= 9 ? 1 : 0.4 }}>
                <Phone size={15} /> Send verification code
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
                <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} /> <span style={{ fontSize: 12, color: 'var(--color-text-3)' }}>or</span>
                <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
              </div>
              <Link href="/" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>Continue without account</Link>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                {otp.map((d, i) => (
                  <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={d} onChange={e => handleOtp(e.target.value, i)}
                    style={{ width: '100%', height: 56, textAlign: 'center', fontFamily: "'Inter', sans-serif", fontSize: 24, fontWeight: 700, border: `2px solid ${d ? 'var(--color-amber)' : 'var(--color-border)'}`, borderRadius: 4, outline: 'none', background: d ? 'var(--color-amber-light)' : 'white', transition: 'all 0.15s ease' }} />
                ))}
              </div>
              <button onClick={() => otp.join('').length === 6 && (window.location.href = '/')} disabled={otp.join('').length < 6} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: 8, opacity: otp.join('').length === 6 ? 1 : 0.4 }}>
                Verify & continue <ArrowRight size={15} />
              </button>
              <button onClick={() => setStep('phone')} style={{ width: '100%', textAlign: 'center', fontSize: 13, color: 'var(--color-text-3)', background: 'none', border: 'none', cursor: 'pointer', marginTop: 12 }}>
                ← Change number / Resend
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
