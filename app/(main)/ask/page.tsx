'use client'
import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, FileText, Scale } from 'lucide-react'

interface Message { role: 'user' | 'assistant'; content: string; citations?: string[] }

const EXAMPLE_QUESTIONS = [
  'My landlord has not returned my deposit after 45 days. What can I do?',
  'I was dismissed without a hearing. Is this legal under Kenyan law?',
  'The phone I bought stopped working after 2 weeks. Am I entitled to a refund?',
  'My employer has not paid my salary for 3 months. What are my options?',
]

const MOCK_RESPONSES: Record<string, { content: string; citations: string[] }> = {
  default: {
    content: `Based on the situation you have described, here is the relevant Kenyan law:

**Your rights under the Landlord and Tenant Act (Cap 301):**

A landlord is required to return a security deposit within **30 days** of the tenant vacating the premises, minus any lawful deductions. After 45 days, your landlord is clearly in breach of this obligation.

**Recommended steps:**

1. Send a formal demand letter (see the Letter Generator below) citing Section 4 of the Rent Restriction Act (Cap 296), giving 14 days to comply.

2. If no response, file a reference at the **Rent Restriction Tribunal** in your county. Filing fees are nominal (approximately KES 500).

3. The Tribunal has power to order immediate repayment plus interest.

**Important:** Keep all evidence: tenancy agreement, receipts, move-in inventory, and any communications with your landlord.`,
    citations: ['Cap 301 · Landlord & Tenant Act', 'Cap 296 · Rent Restriction Act', 'Rent Restriction Tribunal Rules'],
  },
}

export default function AskHakiPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async (text?: string) => {
    const q = text || input.trim()
    if (!q || loading) return
    setInput('')
    const userMsg: Message = { role: 'user', content: q }
    setMessages(m => [...m, userMsg])
    setLoading(true)

    // TODO: Replace with real Claude API call
    // POST /api/ask with { messages: [...messages, userMsg] }
    await new Promise(r => setTimeout(r, 1400))

    const resp = MOCK_RESPONSES.default
    setMessages(m => [...m, { role: 'assistant', content: resp.content, citations: resp.citations }])
    setLoading(false)
  }

  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '40px 0 32px' }}>
        <div className="container-narrow">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>AI-powered · Kenya law</span>
          <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: 'var(--color-ink)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Ask Haki
          </h1>
          <p style={{ fontSize: 16, color: 'var(--color-text-2)', lineHeight: 1.7 }}>
            Describe your situation. Get a plain-language answer grounded in Kenyan law, with every statute cited.
          </p>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="container-narrow" style={{ flex: 1, paddingTop: 32, paddingBottom: 120 }}>

          {/* Empty state */}
          {messages.length === 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, padding: '12px 16px', background: 'var(--color-amber-light)', border: '1px solid rgba(200,144,42,0.3)', borderRadius: 6 }}>
                <Scale size={16} color="var(--color-amber-dark)" />
                <p style={{ fontSize: 13, color: 'var(--color-amber-dark)', lineHeight: 1.5 }}>
                  <strong>Legal information, not legal advice.</strong> For your specific situation, consult a certified Kenyan advocate.
                </p>
              </div>

              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>Common questions</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {EXAMPLE_QUESTIONS.map((q, i) => (
                  <button key={i} onClick={() => send(q)} style={{
                    textAlign: 'left', padding: '14px 16px',
                    background: 'white', border: '1px solid var(--color-border)',
                    borderRadius: 6, cursor: 'pointer', fontSize: 14, color: 'var(--color-text)',
                    lineHeight: 1.5, transition: 'all 0.15s ease',
                  }}
                    onMouseEnter={e => { (e.currentTarget).style.borderColor = 'var(--color-amber)'; (e.currentTarget).style.background = 'var(--color-amber-light)' }}
                    onMouseLeave={e => { (e.currentTarget).style.borderColor = 'var(--color-border)'; (e.currentTarget).style.background = 'white' }}
                  >&ldquo;{q}&rdquo;</button>
                ))}
              </div>
            </div>
          )}

          {/* Chat messages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                {msg.role === 'user' ? (
                  <div className="chat-bubble-user">{msg.content}</div>
                ) : (
                  <div style={{ maxWidth: '90%' }}>
                    {/* AI label */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-amber)' }} />
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Haki AI · Kenya Law</span>
                    </div>
                    <div className="chat-bubble-ai" style={{ whiteSpace: 'pre-line' }}>
                      {msg.content.split('\n').map((line, j) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return <p key={j} style={{ fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8, marginTop: j > 0 ? 12 : 0 }}>{line.replace(/\*\*/g, '')}</p>
                        }
                        if (line.match(/^\d+\./)) {
                          return <div key={j} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700, color: 'var(--color-amber)', flexShrink: 0, minWidth: 20 }}>{line.split('.')[0]}.</span>
                            <span style={{ fontSize: 14 }}>{line.split('.').slice(1).join('.').trim()}</span>
                          </div>
                        }
                        return line ? <p key={j} style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 6 }}>{line}</p> : <div key={j} style={{ height: 6 }} />
                      })}
                    </div>
                    {/* Citations */}
                    {msg.citations && (
                      <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {msg.citations.map(c => (
                          <span key={c} className="law-chip">{c}</span>
                        ))}
                      </div>
                    )}
                    {/* Generate letter CTA */}
                    <div style={{ marginTop: 12 }}>
                      <a href="/letters" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: 'var(--color-amber-dark)', textDecoration: 'none' }}>
                        <FileText size={12} /> Generate a formal letter based on this situation
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div className="chat-bubble-ai" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Loader2 size={14} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                  <span style={{ fontSize: 13, color: 'var(--color-text-3)' }}>Analysing Kenyan law…</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        {/* Fixed input bar */}
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(250,248,244,0.97)', backdropFilter: 'blur(12px)', borderTop: '1px solid var(--color-border)', padding: '16px 0' }}>
          <div className="container-narrow">
            <div style={{ display: 'flex', gap: 10 }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
                placeholder="Describe your legal situation…"
                className="input"
                style={{ flex: 1, resize: 'none', height: 52, overflow: 'hidden', lineHeight: 1.6, paddingTop: 14 }}
                rows={1}
              />
              <button
                onClick={() => send()}
                disabled={!input.trim() || loading}
                className="btn btn-primary"
                style={{ flexShrink: 0, opacity: input.trim() && !loading ? 1 : 0.4 }}
                aria-label="Send"
              >
                <Send size={16} />
              </button>
            </div>
            <p style={{ fontSize: 11, color: 'var(--color-text-3)', marginTop: 8, textAlign: 'center', fontFamily: "'Inter', sans-serif", letterSpacing: '0.04em' }}>
              HAKI AI · GENERAL LEGAL INFORMATION ONLY · NOT LEGAL ADVICE
            </p>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  )
}
