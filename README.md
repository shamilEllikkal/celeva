This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# Celeva Current Project Notes

This root documentation set describes how the Celeva project is currently set up and how the app flows today.

It is based on the present codebase, not only the product vision.

## Files

- [SETUP.md](SETUP.md) - local stack, commands, environment variables, and runtime notes.
- [STRUCTURE.md](STRUCTURE.md) - folder structure, rendering approach, routes, state, and shared utilities.
- [SECURITY.md](SECURITY.md) - auth flow, session handling, role protection, and security standards.
- [API.md](API.md) - current route handlers and their responsibilities.
- [DATABASE.md](DATABASE.md) - current Mongoose models and relationships.
- [USER-FLOWS.md](USER-FLOWS.md) - homepage, explore, talent profile, booking, pricing, and admin flows.

## Current Snapshot

Celeva is a Next.js App Router project using Next 16.2.6, React 19.2.4, TypeScript, Tailwind CSS 4, Mongoose, NextAuth, Zustand, Zod, and Lucide icons.

The app currently supports:

- Public homepage and pricing page.
- Protected explore and talent detail pages for signed-in users.
- Protected admin dashboard pages for admin users.
- Email/password registration and login through a custom session cookie.
- Google sign-in through NextAuth.
- Talent browsing, filtering, and dynamic talent profiles.
- Booking request creation from a talent profile modal.
- Subscription plan APIs backed by MongoDB.

Important Next 16 note: this project uses `src/proxy.ts`. In Next 16, the old `middleware` convention is deprecated and renamed to `proxy`.
