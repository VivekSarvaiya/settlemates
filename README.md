# SettleMates

SettleMates is a collaborative shared-expense manager for group trips, one-time bill splits, shared living, and group events. Instead of juggling spreadsheets and chat messages, everyone can track expenses in one place, see live balances, and settle up effortlessly with a transparent "who pays whom" payment plan.

## Stack

Full-stack monolith on Next.js 16 (App Router) with React, strict TypeScript, Tailwind CSS v4, and shadcn/ui (Base UI) primitives. Business logic lives in domain modules — `trips`, `expenses`, `members`, `settlement`, `notifications`, `auth` — with a tested split engine and an integer-safe settlement engine (BigInt totals, deterministic minimal-payment matching) at the core. Backend is Next.js Route Handlers and Server Actions with Prisma over Supabase Postgres; Supabase also handles Auth, Storage, and Realtime. Deployed on Vercel, with Resend for email, PostHog and Vercel Analytics/Speed Insights, Sentry for errors, and Vitest + React Testing Library for tests. Managed with pnpm. The marketing site and Quick Split calculator are live; database and auth wiring is still in progress.

## SEO

Server-rendered pages with per-route metadata and Open Graph images, plus a generated sitemap, `robots.txt`, and web app manifest. Structured data includes `WebSite` and `Organization` (so Google can show the site name), `FAQPage` on the calculator, and `BlogPosting` on articles. The blog has an RSS feed, and internal links connect the guides. Analytics strip URL fragments so shared splits stay private.

## The fun part

The homepage turns its own headline into the answer: type in who paid what and "Split expenses with friends" becomes "Amit owes you ₹600." The marketing grid is a live playground — a settlement graph you can shuffle and trace, paisa receipts with leftover change, a share-link tile that builds a real `#split=` link, and a preview of the exact message you'd paste into the group chat. Quick Split needs no account and stores nothing: the whole split travels in the URL fragment. And yes, the 404 is an animated "4₹4" with a joke receipt.
