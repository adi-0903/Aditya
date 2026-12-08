# Aditya — Portfolio

Personal portfolio website for **Aditya Singhal** (AI Engineer, Full-Stack Developer & Frontend Engineer).

## Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion + GSAP (`ScrollTrigger`) + Lenis smooth scroll

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set:
- `INBOX_PASSWORD` to unlock the private Inbox at `/messages`.
- At least one email provider (`RESEND_API_KEY`, `WEB3FORMS_ACCESS_KEY`, `EMAILJS_*`, or `CONTACT_WEBHOOK_URL`) so inquiries also forward to your Gmail.
- Locally, incoming messages are saved automatically in `.data/contact-messages.json` and readable at `http://localhost:3000/messages`.

## Deployment (Vercel)
Deployable directly on [Vercel](https://vercel.com/). Add these Environment Variables in Vercel Project Settings:
1. `INBOX_PASSWORD` (for reading messages at `/messages`)
2. `RESEND_API_KEY` or `WEB3FORMS_ACCESS_KEY` (for Gmail delivery)
3. `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (or `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`) for permanent cloud Inbox storage on `/messages`.
