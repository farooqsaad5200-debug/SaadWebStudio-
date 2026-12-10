# THE SAAD WEB STUDIO — Website

Next.js 14 · TypeScript · Tailwind · Framer Motion · Lucide

## Install & run
```bash
npm install
cp .env.example .env.local   # then fill values
npm run dev                  # http://localhost:3000
```

## Folder structure
```
public/            logo.png, founder.jpg
src/config/site.ts ALL editable content (prices, contact, socials, portfolio, stats, testimonials)
src/app/           layout.tsx (SEO metadata), page.tsx, globals.css, api/contact/route.ts
src/components/    Hero, Sections, Contact, Chrome (nav/footer/socials), Shell (loader/cursor), ui (animation helpers)
```

## Environment variables
| Name | Purpose |
|---|---|
| RESEND_API_KEY | Resend API key (resend.com) for the contact form |
| CONTACT_TO_EMAIL | Inbox that receives inquiries |
| CONTACT_FROM_EMAIL | Verified sender (`onboarding@resend.dev` works for testing) |
| NEXT_PUBLIC_SITE_URL | Your live URL (SEO) |

Until these are set, the form shows an honest "not configured" error — it never fakes success.

## Deploy to Vercel
1. Push the folder to GitHub. 2. vercel.com → New Project → import repo. 3. Add the env variables above. 4. Deploy.

## Editing content (src/config/site.ts)
- **Prices:** `packages[].price` (replace "Starting at $XX").
- **Contact:** set `site.email` and `site.whatsapp` (digits with country code); buttons appear automatically.
- **Socials:** `site.socials` (Instagram is already set; add facebook/linkedin/github URLs).
- **Portfolio:** edit `portfolio[]`; put a screenshot in `public/` and set `image: "/shot.png"` and `url`.
- **Stats:** set a number in `stats[].value` (null shows "—").
- **Testimonials:** replace placeholders only with genuine feedback.
