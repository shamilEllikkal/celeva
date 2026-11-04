# Celeva

A talent discovery and booking platform built with **Next.js, React, TypeScript, Tailwind CSS, and MongoDB**.

Celeva brings talent discovery, profile browsing, booking requests, and subscription management into one application.

## What it does

- Browse and search talent profiles.
- View individual talent pages and service information.
- Create booking requests from talent profiles.
- Register and sign in with email/password or Google.
- Manage subscription plans.
- Provide protected administration pages for managing talent records.

> This README describes the current codebase. Some product areas may still be under active development.

## Tech stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 16, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | MongoDB, Mongoose |
| Authentication | NextAuth, custom session cookies |
| State management | Zustand |
| Validation | Zod |

## Getting started

### Prerequisites

- Node.js compatible with the project dependencies
- npm
- A MongoDB database

### Installation

```bash
git clone https://github.com/shamilEllikkal/celeva.git
cd celeva
npm install
```

Create a local environment file using the variables required by the application. Keep credentials and API keys out of version control.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Run the production server
npm run lint     # Run ESLint
```

## Project documentation

The repository includes additional technical documentation:

- [Setup and environment](SETUP.md)
- [Application structure](STRUCTURE.md)
- [Authentication and security](SECURITY.md)
- [API architecture](API.md)
- [Database design](DATABASE.md)
- [User flows](USER-FLOWS.md)

## Project structure

The application uses the Next.js App Router. API route handlers live under `src/app/api`, shared utilities under `src/lib`, and Mongoose models under `src/models`.

## Status

Celeva is an evolving project. Features and implementation details may change as development continues.

---

Built by [Shamil E](https://github.com/ShamilEllikkal).
