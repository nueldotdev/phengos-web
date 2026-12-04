# Phengos Consulting

One-page marketing website for **Phengos Consulting** (est. 2026), built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Project Structure

- `app/page.tsx` — Single-page composition (`Navbar`, `HeroSection`, `ServicesSection`, `ProcessSection`, `ContactSection`, `Footer`)
- `app/layout.tsx` — Root layout, metadata API (Open Graph & Twitter cards), skip-to-content link, and font CSS variables
- `app/globals.css` — Tailwind CSS v4 `@theme inline` registration for brand colours (`navy`, `gold`, `ivory`) and font families
- `app/icon.tsx`, `app/sitemap.ts`, `app/robots.ts` — Branded favicon and SEO routes
- `src/content/site.ts` — Single source of truth for all page copy, service items, process steps, and placeholders (`[ONE-LINE PROMISE]`, `[RESPONSE TIME]`)
- `src/lib/fonts.ts` — Single file for swapping Google Fonts (`Cinzel`, `Newsreader`, `Figtree`)
- `src/lib/whatsapp.ts` — `https://wa.me/...` URL builder reading `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `src/actions/contact.ts` — Contact form Server Action (honeypot spam check, basic IP rate limiter, server-side validation, and placeholder for Resend + Zod wiring)
- `src/components/` — Modular section and UI components
- `public/logo.jpeg` — Circular brand crest

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public (client + server) | WhatsApp number in international format with **no `+` or spaces** (e.g. `447700900000`). |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL used for Open Graph, `sitemap.xml`, and `robots.txt` (e.g. `https://phengosconsulting.com`). |
| `RESEND_API_KEY` | Server-only | Resend API key used by the contact Server Action once enabled. |
| `CONTACT_TO_EMAIL` | Server-only | Inbox address that receives contact form enquiries. |
| `CONTACT_FROM_EMAIL` | Server-only | Sender address shown on outgoing emails (e.g. `Phengos Consulting <hello@yourdomain.com>`). |

## Email Form & Resend Setup

> **Current status:** As requested, `zod` and `resend` package integration in `src/actions/contact.ts` is left unimplemented for now. The contact form includes accessible labels, ARIA error/status states, a hidden honeypot field, a basic per-IP rate limit, and lightweight server-side validation so it is ready to wire up when you install `resend` and `zod`:
>
> ```bash
> npm install resend zod
> ```

### Important Resend Domain & Testing Requirements

- **Domain verification (SPF & DKIM):** Before Resend can send emails from your own domain (e.g. `hello@phengosconsulting.com` in `CONTACT_FROM_EMAIL`), you must add and verify your domain inside the Resend dashboard by publishing the required **SPF** and **DKIM** DNS records with your domain registrar.
- **Testing without a verified domain:** While testing with Resend's sandbox sender (`onboarding@resend.dev`), Resend restricts delivery so that you can **only send emails to the email address of your Resend account owner**. Sending to any other recipient requires verifying your domain first.

## Customising Copy & Fonts

- **Copy & placeholders:** Edit `src/content/site.ts`. Be sure to replace `[ONE-LINE PROMISE]` and `[RESPONSE TIME]` before launching.
- **Fonts:** Edit `src/lib/fonts.ts` to swap `Cinzel`, `Newsreader`, or `Figtree` while preserving the exported CSS variable names.

## Deploying to Vercel

1. Push this repository (`phengos-site`) to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
   - If the Next.js app lives in the `phengos-site` subfolder of a monorepo, set **Root Directory** to `phengos-site`.
3. In **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `NEXT_PUBLIC_SITE_URL`
   - `RESEND_API_KEY` (when enabling email delivery)
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
4. Deploy and attach your custom domain in **Project Settings → Domains**.
# phengos-web
