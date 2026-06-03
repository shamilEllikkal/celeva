# security.md — Celeva Security Standards

# Purpose

This document defines the security architecture, authentication standards, API protection rules, data handling policies, and secure development practices for the Celeva platform.

The goal is to ensure:
- Secure user authentication
- Safe data handling
- Protected APIs
- Secure booking workflows
- Scalable security architecture
- Production-level security standards

Security must be treated as a core part of development, not an optional feature.

---

# Security Philosophy

Celeva should prioritize:
- Secure-by-default development
- Least privilege access
- Input validation
- Data protection
- API security
- Secure authentication
- Secure infrastructure practices
- User privacy protection

---

# Authentication Standards

## Authentication Method
Preferred:
- JWT Authentication
- Secure HTTP-only cookies
- OAuth support (optional)

---

## Password Security

Requirements:
- Hash passwords using bcrypt
- Never store plain-text passwords
- Enforce strong password validation
- Use secure password reset flows
- Prevent password exposure in logs

---

## Session Security

Requirements:
- Use secure cookies
- Use HTTP-only cookies
- Enable SameSite protection
- Use token expiration
- Rotate refresh tokens when necessary

---

# Authorization Rules

## Role-Based Access Control

Roles may include:
- User
- Celebrity
- Admin
- Super Admin

Each role should only access authorized resources.

Never trust frontend authorization alone.

Authorization must always be validated on the backend.

---

# API Security

## Validation

All incoming requests must:
- Be validated
- Be sanitized
- Reject invalid input

Use schema validation libraries whenever possible.

Examples:
- Zod
- Joi
- Express Validator

---

## API Protection

Requirements:
- Rate limiting
- Request validation
- Authentication middleware
- Authorization middleware
- Error handling
- Secure headers

Sensitive routes must always be protected.

---

## Error Handling

Avoid exposing:
- Stack traces
- Internal database errors
- Server implementation details
- Sensitive environment data

Use safe generic error responses in production.

---

# Database Security

## MongoDB Security

Requirements:
- Use environment variables for connection strings
- Restrict database access
- Enable database authentication
- Validate schemas properly
- Avoid unsafe queries
- Use indexing properly

---

## Data Validation

All database inputs must:
- Be sanitized
- Be validated
- Prevent injection attacks

Never trust client-side validation alone.

---

# Environment Variable Security

## Rules

Sensitive data must never be hardcoded.

Use `.env` files for:
- Database URLs
- JWT secrets
- API keys
- OAuth secrets
- Payment secrets

---

## Important

Never commit:
- `.env`
- Secret keys
- API credentials
- Private certificates

Ensure `.gitignore` protects sensitive files.

---

# Frontend Security

## Rules

- Avoid exposing secrets to the client
- Keep sensitive logic on the server
- Use secure authentication flows
- Validate uploaded files
- Sanitize user-generated content
- Prevent XSS vulnerabilities

---

# File Upload Security

All uploads must:
- Validate file types
- Validate file sizes
- Prevent executable uploads
- Use secure storage solutions
- Rename uploaded files safely

Avoid direct execution of uploaded content.

---

# Payment & Booking Security

Future payment integration must include:
- Secure payment gateways
- Server-side payment verification
- Transaction validation
- Fraud prevention measures
- Secure webhook validation

Never trust payment success from the frontend alone.

---

# Rate Limiting

Critical endpoints should implement rate limiting.

Examples:
- Login routes
- OTP routes
- Password reset routes
- Booking requests
- Search APIs

This helps prevent:
- Abuse
- Spam
- Brute-force attacks

---

# CORS & Headers

Use secure CORS policies.

Avoid:
- Wildcard origins in production
- Unrestricted API access

Use secure HTTP headers:
- Helmet middleware
- CSP headers
- X-Frame-Options
- XSS protection headers

---

# Logging & Monitoring

Production systems should:
- Log errors safely
- Avoid logging sensitive data
- Monitor suspicious activity
- Track authentication failures

Sensitive information should never appear in logs.

---

# Dependency Security

Requirements:
- Regular dependency updates
- Avoid vulnerable packages
- Audit dependencies frequently
- Remove unused packages

Use:
```bash
npm audit
```

---

# Current Auth and Security Implementation

Celeva currently has two authentication paths:

1. Custom email/password auth using a `celeva_session` cookie.
2. Google OAuth using NextAuth.

## Custom Email/Password Auth

Registration uses `POST /api/auth/register`. The API validates input with Zod, connects to MongoDB, rejects duplicate emails, hashes passwords with Node `crypto.scrypt`, creates a `User`, creates a `Session`, and sets the `celeva_session` cookie.

Login uses `POST /api/auth/login`. The API validates credentials, rejects Google-only accounts without a `passwordHash`, verifies the password, creates a session document, and sets the custom session cookie.

## Session Cookie

The custom session cookie is named `celeva_session`.

Session helper behavior lives in `src/lib/auth.ts`.

`getSessionFromRequest(request)` checks a bearer token, the `celeva_session` cookie, and then a NextAuth server session fallback. It returns `{ session, user }` or `null`.

## Google Auth

NextAuth configuration lives in `src/auth.ts`.

On Google sign-in, the app upserts a user by email, defaults the user type to `user`, and enriches JWT/session data with `id` and `type`.

## Role Handling

User roles are stored as `"admin" | "user"` in `User.type`.

`src/proxy.ts` resolves the user type from the NextAuth JWT or the custom session cookie, then applies:

- No valid user on `/explore`, `/talent/*`, or `/admin/*`: redirect to `/sign-in`.
- Admin on `/explore` or `/talent/*`: redirect to `/admin`.
- Non-admin on `/admin/*`: redirect to `/explore`.

## Important Current Notes

- API routes are not globally protected by proxy.
- Some sensitive route handlers check the session directly, such as celebrity creation and subscription actions.
- Booking creation currently relies on client-side user checks in the modal but the `POST /api/bookings` handler itself does not require a session.
