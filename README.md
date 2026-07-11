# Haki

Plain-language legal rights platform for Kenya: housing, employment, and consumer protection, grounded in Kenyan law.

## Features

- **Rights guides** for housing, work, and consumer pillars, with statute citations
- **Ask Haki AI** — chat interface for plain-language legal questions
- **Letter Generator** — eviction, dismissal, and refund demand letter templates
- **Legal Aid finder** — filterable directory of free/subsidised aid organisations
- **Emergency Help** — hotlines and step-by-step crisis guidance

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion

## Structure

```
app/(main)/        public routes: home, guides, ask, letters, legal-aid,
                    emergency, auth, about, terms, privacy, resources
components/layout/  Navbar, Footer
components/sections/ homepage sections: Hero, Situations, Guides, Tools
lib/data.ts         guide content, legal aid directory, letter templates
lib/utils.ts        cn() and pillar/cost styling helpers
```

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Status

The frontend is functional end to end. Ask Haki AI, auth, and the Letter Generator currently run on mock data: there are no API routes or a database wired up yet.

## Disclaimer

Haki provides general legal information, not legal advice. Content should be reviewed by a Kenyan advocate before being relied on for real legal action.
