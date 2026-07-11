import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Haki: Know your rights. Use them.',
  description: 'Plain-language legal rights for Kenyans. Housing, employment, and consumer protection, powered by AI and grounded in Kenyan law.',
  keywords: ['Kenya legal rights', 'tenant rights Kenya', 'employment law Kenya', 'consumer protection Kenya'],
}
export const viewport: Viewport = { themeColor: '#0F1923', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
