import Link from 'next/link'

const SECTIONS = [
  {
    num: '01', title: 'Acceptance of these terms',
    body: 'By accessing or using Haki (the "Service"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Service. We may update these terms from time to time, and continued use after changes take effect constitutes acceptance of the revised terms.',
  },
  {
    num: '02', title: 'Haki provides information, not legal advice',
    body: 'Haki publishes plain-language legal information based on published Kenyan law. Nothing on this platform, including guides, the letter generator, or responses from Ask Haki AI, constitutes legal advice or creates an advocate-client relationship. For guidance on your specific situation, consult an advocate registered with the Law Society of Kenya.',
  },
  {
    num: '03', title: 'Ask Haki AI',
    body: 'Ask Haki AI generates responses using an AI model grounded in Kenyan statutes. Responses may occasionally be incomplete, out of date, or inaccurate. You are responsible for verifying any statute, case citation, or procedural step before relying on it, particularly in time-sensitive or high-stakes matters.',
  },
  {
    num: '04', title: 'Letter Generator',
    body: 'Letters produced by the Letter Generator are templates based on the information you provide. Haki does not review, file, or send these letters on your behalf, and does not guarantee any particular outcome from using them. You are responsible for checking accuracy and appropriateness before sending a generated letter to any party.',
  },
  {
    num: '05', title: 'Accounts and phone verification',
    body: 'Creating an account requires verification of a Kenyan phone number by one-time passcode. You are responsible for keeping your account credentials secure and for all activity under your account. You may use most of Haki without an account; an account is only required to save guides or track letters.',
  },
  {
    num: '06', title: 'Acceptable use',
    body: 'You agree not to misuse the Service: no scraping or bulk-extracting content without permission, no impersonating another person, no submitting unlawful or harmful content through Ask Haki or the Letter Generator, and no attempting to disrupt or reverse-engineer the platform.',
  },
  {
    num: '07', title: 'Intellectual property',
    body: 'Guides, templates, and other original content on Haki are owned by Haki Legal or its licensors. You may use generated letters and guide content for your personal legal matters. Reproducing or redistributing Haki\'s content for commercial purposes requires our written permission.',
  },
  {
    num: '08', title: 'Limitation of liability',
    body: 'Haki is provided "as is" and "as available," without warranties of any kind. To the fullest extent permitted by Kenyan law, Haki Legal is not liable for any loss or damage arising from reliance on information, AI-generated responses, or generated letters obtained through the Service.',
  },
  {
    num: '09', title: 'Governing law',
    body: 'These terms are governed by the laws of the Republic of Kenya. Any dispute arising from these terms or your use of the Service will be subject to the exclusive jurisdiction of the courts of Kenya.',
  },
]

export default function TermsPage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64 }}>
      <div style={{ background: 'var(--color-ink)', padding: '64px 0 48px' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Legal</span>
          <h1 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Terms of Service
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)' }}>Last updated: June 2026</p>
        </div>
      </div>

      <div className="container-narrow" style={{ paddingTop: 56, paddingBottom: 96 }}>
        {SECTIONS.map(section => (
          <div key={section.num} className="guide-section" style={{ paddingBottom: 40 }}>
            <div className="section-number">[{section.num}]</div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 12 }}>{section.title}</h2>
            <p style={{ fontSize: 15, color: 'var(--color-text-2)', lineHeight: 1.8 }}>{section.body}</p>
          </div>
        ))}

        <div className="notice-box">
          <div className="notice-box-label">Questions</div>
          <p style={{ fontSize: 14, color: 'var(--color-ink)', lineHeight: 1.7 }}>
            If you have questions about these terms, contact us at <strong>hello@haki.ke</strong>, or read our{' '}
            <Link href="/privacy" style={{ color: 'var(--color-amber-dark)', fontWeight: 600 }}>Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
