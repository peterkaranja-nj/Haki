import { ExternalLink } from 'lucide-react'

const RESOURCE_GROUPS = [
  {
    title: 'Legislation & case law',
    items: [
      { name: 'Kenya Law', desc: 'The official repository of Kenyan legislation, case law, and law reports, maintained by the National Council for Law Reporting.', href: 'https://new.kenyalaw.org/' },
      { name: 'The Kenya Gazette', desc: 'Weekly official gazette notices, appointments, and subsidiary legislation, published by the Government Press.', href: 'https://new.kenyalaw.org/gazettes/' },
      { name: 'Parliament of Kenya', desc: 'Bills, Acts of Parliament, and Hansard records from the National Assembly and Senate.', href: 'http://parliament.go.ke/' },
    ],
  },
  {
    title: 'Courts & tribunals',
    items: [
      { name: 'The Judiciary of Kenya', desc: 'Court listings, cause lists, and guidance for the High Court, Magistrates\' Courts, and specialised courts.', href: 'https://judiciary.go.ke/' },
      { name: 'Employment and Labour Relations Court', desc: 'The specialised court handling employment and workplace disputes referenced throughout our Worker Rights guides.', href: 'https://judiciary.go.ke/employment-and-labour-relations-court/' },
    ],
  },
  {
    title: 'Regulators',
    items: [
      { name: 'Competition Authority of Kenya', desc: 'Enforces the Consumer Protection Act 2012 and investigates unfair trade practices referenced in our Consumer Rights guides.', href: 'https://cak.go.ke/' },
      { name: 'Office of the Data Protection Commissioner', desc: 'Oversees compliance with the Data Protection Act 2019 and handles complaints about misuse of personal data.', href: 'https://www.odpc.go.ke/' },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <div style={{ background: 'var(--color-cream)', paddingTop: 64, minHeight: '100vh' }}>
      <div style={{ background: 'var(--color-ink)', padding: '64px 0 48px' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Official sources</span>
          <h1 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Government Gazettes & Resources
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 560 }}>
            Haki's guides are written in plain language, but the primary sources are always official. These are the government and judicial bodies our content is grounded in.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 56, paddingBottom: 96 }}>
        {RESOURCE_GROUPS.map(group => (
          <div key={group.title} style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--color-border)' }}>
              {group.title}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {group.items.map(item => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover"
                  style={{ padding: 24, textDecoration: 'none', display: 'block' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-ink)' }}>{item.name}</h3>
                    <ExternalLink size={14} color="var(--color-text-3)" style={{ flexShrink: 0 }} />
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--color-text-2)', lineHeight: 1.65 }}>{item.desc}</p>
                </a>
              ))}
            </div>
          </div>
        ))}

        <div className="notice-box">
          <div className="notice-box-label">A note on external links</div>
          <p style={{ fontSize: 14, color: 'var(--color-ink)', lineHeight: 1.7 }}>
            These links lead to official government and judiciary websites outside Haki. We check them periodically, but government sites occasionally restructure their URLs. If a link is broken, let us know at <strong>hello@haki.ke</strong>.
          </p>
        </div>
      </div>
    </div>
  )
}
