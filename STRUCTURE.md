# structure.md — Celeva Project Structure

# Purpose

This document defines the folder architecture, routing strategy, component organization, API structure, naming conventions, and scalability rules for the Celeva platform.

The goal is to maintain:
- Clean architecture
- Scalable development
- Reusable systems
- SEO-first structure
- Performance-focused organization
- Maintainable codebase

---

# Architecture Philosophy

The project structure should prioritize:
- Scalability
- Feature-based organization
- Separation of concerns
- Reusability
- Performance optimization
- SEO-first rendering
- Clean maintainability

---

# Recommended Tech Stack

## Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- Framer Motion

## Backend
- Node.js
- Express.js

## Database
- MongoDB

---

# Root Project Structure

```txt
celeva/
│
├── app/
├── components/
├── features/
├── lib/
├── services/
├── hooks/
├── context/
├── store/
├── styles/
├── public/
├── types/
├── utils/
├── config/
├── constants/
├── middleware/
├── api/
├── docs/
├── ai/
└── tests/

---

# Current Project Structure

Celeva currently uses a `src/` based Next.js App Router layout.

```text
src/app             App Router pages, layouts, loading states, and API route handlers
src/components      Shared UI, auth UI, dashboard UI, forms, tables, and modals
src/lib             Auth helpers, MongoDB connection, static subscription/talent types
src/models          Mongoose models
src/store           Zustand client stores
public/images       Product and talent imagery
scripts             Project scripts
```

## Current Rendering Pattern

Server components are used for static and SEO-important routes where possible:

- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/pricing/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/talent/[slug]/page.tsx`
- Admin page shells

Client components are used where browser state or interaction is needed:

- `src/components/explore-controls.tsx`
- `src/components/booking-selector.tsx`
- Auth forms
- Admin tables and form controls
- Zustand-backed stores

## Current Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Homepage with hero, categories, trending talent, and how-it-works content. |
| `/pricing` | `src/app/pricing/page.tsx` | Membership pricing and plan comparison. |
| `/sign-in` | `src/app/sign-in/page.tsx` | Sign-in screen. |
| `/sign-up` | `src/app/sign-up/page.tsx` | Registration screen. |
| `/explore` | `src/app/explore/page.tsx` | Protected talent browsing page. |
| `/talent/[slug]` | `src/app/talent/[slug]/page.tsx` | Protected dynamic talent profile. |
| `/admin` | `src/app/admin/page.tsx` | Protected admin dashboard. |
| `/admin/users` | `src/app/admin/users/page.tsx` | User management. |
| `/admin/celebrities` | `src/app/admin/celebrities/page.tsx` | Celebrity/talent management. |
| `/admin/bookings` | `src/app/admin/bookings/page.tsx` | Booking management. |
| `/admin/subscriptions` | `src/app/admin/subscriptions/page.tsx` | Subscription management. |
| `/admin/analytics` | `src/app/admin/analytics/page.tsx` | Analytics page. |
| `/admin/notifications` | `src/app/admin/notifications/page.tsx` | Notifications page. |
| `/admin/settings` | `src/app/admin/settings/page.tsx` | Settings page. |

## Next.js 16 Proxy

This project uses `src/proxy.ts`. In Next 16, the old `middleware` convention is deprecated and renamed to `proxy`.

Current matcher:

```ts
matcher: ["/explore/:path*", "/talent/:path*", "/admin/:path*"]
```

The proxy does not currently protect API routes globally. Individual API handlers perform authorization where needed.
