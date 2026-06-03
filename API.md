# api.md — Celeva API Architecture

# Purpose

This document defines the API architecture, endpoint structure, request handling standards, authentication flow, and API best practices for the Celeva platform.

---

# API Architecture Principles

The API should prioritize:
- Scalability
- Security
- Performance
- Clean structure
- RESTful conventions
- Validation-first architecture

---

# API Base Structure

```txt
/api 

app/api/
│
├── auth/
├── users/
├── celebrities/
├── bookings/
├── subscriptions/
├── reviews/
├── search/
├── uploads/
└── admin/


POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/me


GET     /api/celebrities
GET     /api/celebrities/:slug
POST    /api/celebrities
PATCH   /api/celebrities/:id
DELETE  /api/celebrities/:id

GET     /api/categories

POST    /api/bookings
GET     /api/bookings
GET     /api/bookings/:id
PATCH   /api/bookings/:id
DELETE  /api/bookings/:id

GET     /api/subscriptions/plans
POST    /api/subscriptions/subscribe
GET     /api/subscriptions/current
PATCH   /api/subscriptions/cancel

GET /api/search

---

# Current API Implementation

All current API route handlers live under `src/app/api`.

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create email/password user and custom session. |
| `POST` | `/api/auth/login` | Verify email/password user and create custom session. |
| `POST` | `/api/auth/logout` | Revoke custom session and clear cookie. |
| `GET` | `/api/auth/me` | Return current signed-in user. |
| `POST` | `/api/auth/forgot-password` | Create password reset token. |
| `POST` | `/api/auth/reset-password` | Consume reset token and update password. |
| `GET/POST` | `/api/auth/[...nextauth]` | NextAuth Google auth route. |
| `GET` | `/api/talents` | Return all talent records. |
| `GET` | `/api/talents/[slug]` | Return one talent by slug. |
| `GET` | `/api/celebrities` | Search/filter/paginate talent records. |
| `POST` | `/api/celebrities` | Create a talent record. Admin only. |
| `GET/PATCH/DELETE` | `/api/celebrities/[id]` | Manage one celebrity/talent record by id. |
| `GET` | `/api/categories` | Return available categories. |
| `GET` | `/api/search` | Search endpoint. |
| `GET` | `/api/bookings` | List bookings with optional filters. |
| `POST` | `/api/bookings` | Create a booking request. |
| `GET/PATCH/DELETE` | `/api/bookings/[id]` | Manage one booking by id. |
| `GET` | `/api/subscriptions/plans` | Return available subscription plans. |
| `GET` | `/api/subscriptions/current` | Return current user subscription. |
| `POST` | `/api/subscriptions/subscribe` | Subscribe current user to a plan. |
| `POST` | `/api/subscriptions/cancel` | Cancel current user subscription. |

## Current Security Notes

- Admin-only celebrity creation checks `getSessionFromRequest(request)` and requires `session.user.type === "admin"`.
- Subscription write actions require a session.
- Booking creation currently validates payload shape but does not verify the request session server-side.
