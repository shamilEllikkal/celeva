# setup.md - Celeva Current Setup

## Stack

- Next.js: `16.2.6`
- React: `19.2.4`
- TypeScript: `^5`
- Tailwind CSS: `^4`
- MongoDB through Mongoose `^9.6.2`
- NextAuth `^4.24.14`
- Zustand `^4.5.4`
- Zod `^4.4.3`
- Lucide React `^1.16.0`

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Environment Variables

```env
MONGODB_URI=
NEXTAUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

`MONGODB_URI` is required by `src/lib/mongodb.ts`. The database name is hardcoded as `celeva`.

## Local Runtime

Run:

```bash
npm run dev
```

Default URL:

```text
http://localhost:3000
```

## Next.js 16 Note

This project uses `src/proxy.ts` for route protection. In Next 16, `middleware` is deprecated and renamed to `proxy`.
