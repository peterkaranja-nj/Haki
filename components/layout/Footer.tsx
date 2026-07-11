"use client"
import Link from 'next/link'

export function Footer() {
  return (
    <footer style={{ background: 'var(--color-ink)', color: 'white', paddingTop: 56, paddingBottom: 32 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 16 }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 900, letterSpacing: '-0.02em' }}>HAKI</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: 'var(--color-amber)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>legal</span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: 240 }}>
              Plain-language legal rights for every Kenyan. Built on Kenyan law, maintained by lawyers.
            </p>
          </div>
          {[
            { title: 'Rights Guides', links: [['Housing Rights', '/guides/housing'], ['Worker Rights', '/guides/work'], ['Consumer Rights', '/guides/consumer'], ['All Guides', '/guides']] },
            { title: 'Tools', links: [['Ask Haki AI', '/ask'], ['Letter Generator', '/letters'], ['Find Legal Aid', '/legal-aid'], ['Emergency Help', '/emergency']] },
            { title: 'Company', links: [['About Haki', '/about'], ['Terms of Service', '/terms'], ['Privacy Policy', '/privacy'], ['Government Gazettes', '/resources']] },
          ].map(col => (
            <div key={col.title}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-amber)', marginBottom: 16 }}>{col.title}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(([label, href]) => (
                  <Link key={label} href={href} style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.15s ease' }}
                    onMouseEnter={e => (e.target as HTMLAnchorElement).style.color = 'white'}
                    onMouseLeave={e => (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.5)'}
                  >{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', maxWidth: 560, lineHeight: 1.6 }}>
            © {new Date().getFullYear()} Haki Legal. This platform provides legal information, not legal advice. For specific legal issues, consult a certified Kenyan advocate. Use of this site constitutes acceptance of our legal protocols and procedural guidelines.
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>Contact: hello@haki.ke</p>
        </div>
      </div>
    </footer>
  )
}
