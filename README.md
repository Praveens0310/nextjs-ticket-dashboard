# Next.js Ticket Dashboard

A support ticket dashboard built with **Next.js (App Router, TypeScript)** — a
rebuild of the ticket dashboard for my Node.js Ticket API project, done to get
hands-on with Next.js.

## What it does

- **Dashboard (`/`)** — triage statistics (total, open, in progress, waiting
  on customer, resolved/closed, SLA breaches, critical & unresolved) and a
  ticket table sorted by triage score (priority + SLA breach + status).
- **Status filter + search** — client-side filtering by ticket status and
  free-text search over id, customer, subject and category.
- **Ticket detail pages (`/tickets/[id]`)** — one statically generated page
  per ticket with full fields and its triage score.
- **API route (`/api/tickets`)** — a statically rendered Route Handler
  (`export const dynamic = "force-static"`) returning the ticket list as JSON.

## Data

All 12 tickets are the **synthetic seed tickets** from my Node.js Ticket API
project ([github.com/Praveens0310/nodejs-ticket-api](https://github.com/Praveens0310/nodejs-ticket-api)).
Fictional customers and subjects, labelled synthetic in the UI. No real
customer data is used anywhere.

## Tech used

Next.js 16 (App Router), TypeScript, React 19, plain CSS only (no Tailwind,
no CSS frameworks). No cloud services, no Docker, no Kubernetes.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export to ./out)
```

## Deployment

The app uses `output: "export"` and is deployed as a static site on
**GitHub Pages** (project pages are served under `/nextjs-ticket-dashboard`,
so the Pages build runs with
`NEXT_PUBLIC_BASE_PATH=/nextjs-ticket-dashboard`).

Vercel deployment was not used: no Vercel account is connected to this
workspace, and connecting one needs an interactive sign-in. The app is
written so it also runs on Vercel unchanged (drop the `output: "export"`
setting and the base path).

## What this does NOT claim

- No real client or support work: the tickets are synthetic demo data.
- No Tailwind, no AWS, no Docker/Kubernetes, no backend database — the data
  is a static JSON seed file, and the API route serves that same seed data.
