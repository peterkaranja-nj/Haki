'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, AlertCircle } from 'lucide-react'

const NAV = [
  { href: '/guides',      label: 'Guides' },
  { href: '/ask',         label: 'Ask Haki' },
  { href: '/letters',     label: 'Letter Generator' },
  { href: '/legal-aid',   label: 'Legal Aid' },
  { href: '/emergency',   label: 'Emergency Help', emergency: true },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const solid = scrolled || !isHome

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'all 0.3s ease',
        background: solid ? 'rgba(250,248,244,0.96)' : 'transparent',
        backdropFilter: solid ? 'blur(12px)' : 'none',
        borderBottom: solid ? '1px solid var(--color-border)' : '1px solid transparent',
      }}>
        <div className="container" style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 22, fontWeight: 900,
              color: solid ? 'var(--color-ink)' : 'white',
              letterSpacing: '-0.02em',
              transition: 'color 0.3s ease',
            }}>HAKI</span>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 10, fontWeight: 600,
              color: 'var(--color-amber)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}>legal</span>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="hidden-mobile">
            {NAV.map(link => {
              const active = pathname.startsWith(link.href)
              if (link.emergency) return (
                <Link key={link.href} href={link.href} style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                  color: '#991B1B', textDecoration: 'none',
                  padding: '5px 12px', borderRadius: 4,
                  background: '#FEE2E2', border: '1px solid rgba(153,27,27,0.2)',
                  transition: 'all 0.15s ease',
                }}>
                  <AlertCircle size={12} />
                  {link.label}
                </Link>
              )
              return (
                <Link key={link.href} href={link.href} style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: active ? 600 : 500,
                  color: solid
                    ? (active ? 'var(--color-ink)' : 'var(--color-text-2)')
                    : (active ? 'white' : 'rgba(255,255,255,0.75)'),
                  textDecoration: 'none',
                  padding: '6px 14px', borderRadius: 4,
                  borderBottom: active ? '2px solid var(--color-amber)' : '2px solid transparent',
                  transition: 'all 0.15s ease',
                }}>
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link href="/auth" style={{
              fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
              color: solid ? 'var(--color-ink)' : 'white',
              textDecoration: 'none',
              padding: '7px 16px', borderRadius: 4,
              border: `1.5px solid ${solid ? 'var(--color-ink)' : 'rgba(255,255,255,0.5)'}`,
              transition: 'all 0.2s ease',
            }} className="hidden-mobile">
              Sign In
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: solid ? 'var(--color-ink)' : 'white', padding: 4 }}
              className="show-mobile"
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'var(--color-cream)', paddingTop: 64 }}>
          <nav style={{ display: 'flex', flexDirection: 'column', padding: '16px 24px', gap: 4 }}>
            {NAV.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} style={{
                padding: '14px 16px', fontSize: 16, fontWeight: 500,
                color: link.emergency ? '#991B1B' : 'var(--color-ink)',
                textDecoration: 'none',
                border: '1px solid var(--color-border)',
                borderRadius: 6, display: 'block', marginBottom: 4,
              }}>{link.label}</Link>
            ))}
            <Link href="/auth" onClick={() => setMenuOpen(false)} className="btn btn-outline" style={{ marginTop: 8, justifyContent: 'center' }}>Sign In</Link>
          </nav>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </>
  )
}
