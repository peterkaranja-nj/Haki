import Link from 'next/link'

const SECTIONS = [
  {
    num: '01', title: 'Information we collect',
    body: 'We collect your phone number when you create an account, the questions you ask Ask Haki AI, the details you enter into the Letter Generator, and basic usage data (pages visited, device type) to keep the Service working reliably.',
  },
  {
    num: '02', title: 'How we use your information',
    body: 'We use this information to verify your account, generate AI responses and letters, save your guides and letters if you are signed in, and improve the accuracy and coverage of our legal content. We do not use your data to profile you for advertising.',
  },
  {
    num: '03', title: 'Sharing your information',
    body: 'We do not sell your personal information. Questions submitted to Ask Haki AI are processed by our AI provider solely to generate a response and are not used to identify you. We may disclose information if required by Kenyan law or a valid court order.',
  },
  {
    num: '04', title: 'Data retention and security',
    body: 'We retain account and letter data for as long as your account is active, and delete it within 30 days of account deletion. We use industry-standard safeguards to protect your data, though no online service can guarantee absolute security.',
  },
  {
    num: '05', title: 'Your rights under the Data Protection Act',
    body: 'Under Kenya\'s Data Protection Act, 2019, you have the right to access, correct, or request deletion of your personal data, to object to certain processing, and to lodge a complaint with the Office of the Data Protection Commissioner (ODPC) if you believe your rights have been violated.',
  },
  {
    num: '06', title: 'Cookies',
    body: 'We use a minimal number of cookies to keep you signed in and to remember your preferences. We do not use third-party advertising or tracking cookies.',
  },
  {
    num: '07', title: "Children's privacy",
    body: 'Haki is intended for users aged 18 and above. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, contact us and we will delete it.',
  },
  {
    num: '08', title: 'Changes to this policy',
    body: 'We may update this Privacy Policy from time to time to reflect changes in our practices or in Kenyan law. We will post the updated date at the top of this page whenever we make changes.',
  },
]

export default function PrivacyPage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64 }}>
      <div style={{ background: 'var(--color-ink)', padding: '64px 0 48px' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Legal</span>
          <h1 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)' }}>Last updated: June 2026 · Compliant with the Data Protection Act, 2019 (Kenya)</p>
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
          <div className="notice-box-label">Exercise your rights</div>
          <p style={{ fontSize: 14, color: 'var(--color-ink)', lineHeight: 1.7 }}>
            To access, correct, or delete your data, email <strong>hello@haki.ke</strong>. You may also contact the{' '}
            <a href="https://www.odpc.go.ke/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-amber-dark)', fontWeight: 600 }}>
              Office of the Data Protection Commissioner
            </a>{' '}
            directly. See also our{' '}
            <Link href="/terms" style={{ color: 'var(--color-amber-dark)', fontWeight: 600 }}>Terms of Service</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
