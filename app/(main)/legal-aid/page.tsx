'use client'
import { useState } from 'react'
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react'
import { LEGAL_AID_ORGS } from '@/lib/data'
import { costLabel, costBadge } from '@/lib/utils'

const COUNTIES = ['All counties', 'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru']
const SPECIALISATIONS = ['All types', 'Housing', 'Employment', "Women's rights", 'Human Rights']

export default function LegalAidPage() {
  const [county, setCounty] = useState('All counties')
  const [spec, setSpec] = useState('All types')
  const [cost, setCost] = useState('all')

  const filtered = LEGAL_AID_ORGS.filter(org => {
    if (county !== 'All counties' && !org.county.includes(county)) return false
    if (spec !== 'All types' && !org.specialisation.some(s => s.toLowerCase().includes(spec.toLowerCase()))) return false
    if (cost !== 'all' && org.cost !== cost) return false
    return true
  })

  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64, minHeight: '100vh' }}>
      <div style={{ background: 'var(--color-ink)', padding: '56px 0 48px' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Free & subsidised</span>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,52px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', marginBottom: 12 }}>
            Find Legal Aid
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 520 }}>
            Verified free and subsidised legal aid organisations across Kenya. All contacts checked quarterly.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40, paddingBottom: 96 }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 36, flexWrap: 'wrap' }}>
          <select className="input" value={county} onChange={e => setCounty(e.target.value)} style={{ width: 200 }}>
            {COUNTIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="input" value={spec} onChange={e => setSpec(e.target.value)} style={{ width: 200 }}>
            {SPECIALISATIONS.map(s => <option key={s}>{s}</option>)}
          </select>
          <div style={{ display: 'flex', gap: 6 }}>
            {[['all','All costs'],['free','Free'],['subsidised','Subsidised']].map(([val, label]) => (
              <button key={val} onClick={() => setCost(val)} style={{
                padding: '9px 16px', borderRadius: 4, fontSize: 13, fontWeight: 600,
                cursor: 'pointer', border: `1.5px solid ${cost === val ? 'var(--color-ink)' : 'var(--color-border)'}`,
                background: cost === val ? 'var(--color-ink)' : 'white',
                color: cost === val ? 'white' : 'var(--color-text-2)',
                transition: 'all 0.15s ease',
              }}>{label}</button>
            ))}
          </div>
        </div>

        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>
          {filtered.length} organisations found
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map(org => (
            <div key={org.id} className="card" style={{ padding: '28px 32px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 14 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                    <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--color-ink)' }}>{org.name}</h3>
                    <span className={`badge ${costBadge(org.cost)}`}>{costLabel(org.cost)}</span>
                    <span className="badge badge-gray">{org.type}</span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--color-text-2)', lineHeight: 1.65, maxWidth: 580 }}>{org.description}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                {org.specialisation.map(s => (
                  <span key={s} style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'var(--color-amber-dark)', background: 'var(--color-amber-light)', border: '1px solid rgba(200,144,42,0.3)', padding: '2px 8px', borderRadius: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s}</span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, paddingTop: 16, borderTop: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-2)' }}>
                  <MapPin size={14} color="var(--color-text-3)" /> {org.address}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-2)' }}>
                  <Clock size={14} color="var(--color-text-3)" /> {org.hours}
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                  <a href={`tel:${org.phone}`} className="btn btn-outline btn-sm" style={{ gap: 5 }}>
                    <Phone size={13} /> Call
                  </a>
                  {org.whatsapp && (
                    <a href={`https://wa.me/${org.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ gap: 5, background: '#25D366', border: 'none' }}>
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
