# database.md — Celeva Database Architecture

# Purpose

This document defines the database structure, schema organization, collection relationships, indexing strategy, and database optimization standards for the Celeva platform.

The goal is to maintain:
- Scalable architecture
- Fast querying
- Secure data handling
- Clean schema organization
- Optimized database performance

---

# Database Technology

## Primary Database
MongoDB

## ODM
Mongoose

---

# Database Design Principles

The database architecture should prioritize:
- Scalability
- Flexibility
- Fast querying
- Secure data storage
- Efficient indexing
- Clean relationships
- Performance optimization

---

# Main Collections

```txt
users
celebrities
bookings
subscriptions
reviews
notifications
categories

---

# Current Database Implementation

MongoDB is accessed through Mongoose using `src/lib/mongodb.ts`.

The database name is `celeva`.

| Model | File | Purpose |
| --- | --- | --- |
| `User` | `src/models/Users.ts` | Stores name, email, password hash, and role type. |
| `Session` | `src/models/Session.ts` | Stores hashed custom session tokens and expiry dates. |
| `PasswordReset` | `src/models/PasswordReset.ts` | Stores hashed reset tokens for password reset flows. |
| `Talent` | `src/models/Talent.ts` | Stores celebrity/talent profiles, pricing, availability, highlights, and services. |
| `Booking` | `src/models/Booking.ts` | Stores booking requests with event date, time, notes, price, talent slug, and status. |
| `Subscription` | `src/models/Subscription.ts` | Stores active/cancelled user plan subscriptions. |

`User.type` currently supports `"admin" | "user"`.

`Booking.status` currently supports `"pending" | "confirmed" | "cancelled"`.

`Talent.slug` is unique and is used for `/talent/[slug]`.

Session tokens are not stored raw. The app stores `tokenHash`.
