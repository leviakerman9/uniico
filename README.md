# Uniico Glass India Pvt Ltd — Website

Production-ready B2B industrial manufacturing website built with Next.js App Router, Tailwind CSS v4, and shadcn/ui.

## Requirements

- **Node.js 22 LTS** (installed at `~/node22/` — see below)
- npm 10+

## Development

```bash
# Use Node.js 22 (required — system Node 18 won't work)
export PATH="$HOME/node22/bin:$PATH"

npm run dev
# → http://localhost:3000
```

## Production Build

```bash
export PATH="$HOME/node22/bin:$PATH"
npm run build
npm start
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, Products, Why Us, Process, Certs, Testimonials, CTA |
| `/about` | Company story, timeline, leadership |
| `/products` | Full product catalogue with specs |
| `/services` | Services offered with process flow |
| `/projects` | Completed projects showcase |
| `/contact` | Contact form + department contacts |

## Tech Stack

- **Next.js 16** (App Router, static generation)
- **Tailwind CSS v4**
- **shadcn/ui** (Button, Card, Sheet, Input, Textarea, Badge, etc.)
- **lucide-react** icons
- Frontend-only — no backend, database, or auth

## Contact Actions

All contact actions use:
- `tel:` links for phone calls
- `mailto:` links for email
- `https://wa.me/` links for WhatsApp (form submits via WhatsApp)
