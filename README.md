# Shreya Sudhakar — Portfolio

Next.js 16 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content
All copy lives in `content/site.ts`. Only verified facts belong there:
empty optional fields (links, email, durations, tech stacks, GitHub/live URLs) are
**not rendered**, so the site never shows placeholders. Items marked `// DRAFT`
are layout copy to confirm or rewrite.

- **Resume:** put the PDF at `public/resume.pdf` and rebuild — every resume button appears automatically.
- **Links:** set `site.email`, `site.linkedin`, `site.github`.
- **Projects:** add `stack`, `highlights`, `github`, `live` per project to enrich cards and the detail dialog.

## Contact form
`app/api/contact/route.ts` sends mail through Resend. Copy `.env.example` to
`.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
(on a Resend-verified domain). Until then the form validates input and tells
visitors it isn't connected — it never fakes a successful send.
Includes server-side validation, HTML escaping, a honeypot and a basic per-IP rate limit.
