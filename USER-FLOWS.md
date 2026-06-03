# user-flows.md - Celeva Current User Flows

## Homepage

`src/app/page.tsx` is a server component. It builds a base URL from request headers, fetches `/api/categories` and `/api/celebrities?limit=4`, then renders the hero, categories, trending talent, and how-it-works sections.

## Sign Up

`/sign-up` posts to `/api/auth/register`.

The API validates input, hashes the password, creates a `User`, creates a custom `Session`, and sets the `celeva_session` cookie.

## Sign In

`/sign-in` supports email/password through `/api/auth/login` and Google OAuth through NextAuth.

After sign-in, protected routes use `src/proxy.ts` to redirect based on user role.

## Explore

`/explore` is protected for signed-in non-admin users.

`ExploreControls` loads celebrities and categories through Zustand, then supports category, price, rating, sort, and show-more interactions.

Current limitation: the visible search input is present, but typed search is not wired into the local filter logic yet.

## Talent Profile

`/talent/[slug]` is protected for signed-in non-admin users.

The server page fetches talent data from `/api/talents/[slug]`, generates dynamic metadata, and renders hero media, profile content, event highlights, exclusive services, testimonials, and a booking button.

## Booking

`BookingSelector` opens from the talent profile page.

The modal fetches current user data, loads availability from `/api/talents/[slug]`, lets the user choose date/time and optional details, then posts to `/api/bookings`.

Created bookings start with `pending` status.

Current limitation: booking creation checks user state in the client, but `POST /api/bookings` does not currently require a server-side session.

## Pricing

`/pricing` renders static Silver, Gold, and Platinum plan cards plus a comparison table.

The subscription APIs exist under `/api/subscriptions/*`, but the visible pricing buttons are currently presentational.

## Admin

`/admin` and child routes are protected for admin users.

The admin area uses `AdminShell` and dashboard components for users, celebrities, bookings, subscriptions, analytics, notifications, and settings.

Current note: some dashboard overview metrics are static display values.
