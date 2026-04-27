# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Dreamline Cosmetics Artifact

Path: `artifacts/dreamline-cosmetics` (react-vite, served at `/`).

- Brand: luxury Kenyan beauty store. Hero: "Glow the Dreamline Standard" with 4 looping background videos.
- Currency: KES.
- Contact: WhatsApp 0748750338 (intl: 254748750338), IG @ks_dreamline, location: Muindi Mbingu Street, opposite City Market, Shop No. E6, Nairobi.
- Cart state: localStorage key `dreamline-cart-v1`, exposed via `src/lib/cart.tsx` (`CartProvider`, `useCart`).
- Checkout page: `/checkout` — collects contact, delivery zone, address, payment method (M-Pesa STK push / WhatsApp), then POSTs to `/api/orders`.
- WhatsApp confirmation: every order returns a `wa.me` URL with the full order prefilled; floating green WhatsApp button always visible.

## API Server endpoints

- `GET  /api/healthz`
- `GET  /api/business` — business + delivery zones + mpesa config status
- `GET  /api/delivery-zones`
- `POST /api/orders` — creates order, returns whatsappUrl, triggers M-Pesa STK push if configured
- `GET  /api/orders/:id` — order status (frontend polls while awaiting payment)
- `POST /api/mpesa/callback` — Safaricom Daraja callback receiver

Order/payment data is in-memory (`artifacts/api-server/src/lib/store.ts`). Business config + delivery zones in `artifacts/api-server/src/lib/business.ts`. M-Pesa Daraja helper in `artifacts/api-server/src/lib/mpesa.ts`.

## M-Pesa configuration

Optional secrets — without them, orders still save and WhatsApp confirmation works; STK push is skipped:

- `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_PASSKEY` — Safaricom Daraja credentials
- `MPESA_SHORTCODE` (default `400200`), `MPESA_ACCOUNT_NUMBER` (default `1139754`)
- `MPESA_ENV` — set to `production` for live API, otherwise sandbox
- `PUBLIC_BASE_URL` — overrides callback URL host (defaults to `REPLIT_DEV_DOMAIN`)

## Auth, account, and live ops (Apr 2026)

- User auth: `/api/auth/signup`, `/api/auth/login`, `/api/auth/me`, `/api/auth/orders` — in-memory user store with scrypt password hashing, HMAC bearer tokens (signed with `SESSION_SECRET`, 30-day expiry). Frontend AuthProvider in `src/lib/auth.tsx`, token in `localStorage` key `dreamline-auth-token-v1`.
- Pages: `/login`, `/signup`, `/account` (shows user profile + their orders by email/phone match).
- Navbar: hamburger opens a slide-out `SideMenu` (links to all sections + sign-in/account + WhatsApp/Instagram/TikTok/address). Account icon links to `/login` or `/account` depending on auth state.
- Floating buttons: WhatsApp (bottom-6) and TikTok `@bestskincareinkenya` (bottom-24) stack on the right.
- Live order feed: `GET /api/admin/events` is an SSE stream (`text/event-stream`) emitted by `lib/events.ts` (EventEmitter) on order create/update/paid. Admin page (`/admin`) subscribes via EventSource, shows a live status pill and a real-time activity ticker. When `ADMIN_TOKEN` is set, SSE accepts the token via `?token=` query param (EventSource can't set custom headers).
- Checkout pre-fills name/email/phone from the logged-in user and sends the bearer token so the order can be matched to the account.
