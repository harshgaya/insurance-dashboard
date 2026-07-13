# Insurance Dashboard

Partner dashboard (PBPartners-style) built with Next.js App Router, JavaScript, and Tailwind CSS.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 (redirects to /login).

## Login (hardcoded for now)

- Partner ID: `IP134942`
- Password: `insurance123`

## How it works

- **App Router only.** Every page and every API route lives under `app/`.
- **Auth:** `middleware.js` protects all routes. Unauthed users are redirected to `/login`; unauthed API calls return 401. Login sets an httpOnly cookie via `/api/auth/login`.
- **Proxy APIs:** every data page has its own route under `app/api/...` returning dummy data from `lib/dummyData.js`. Swap the dummy payload for a real DB/backend call later; the page code will not need to change.
- **Loaders:** every page shows a spinner while its API request is in flight (`components/ui/Loader.jsx`, driven by `lib/usePageData.js`).
- **Sticky sidebar:** the shell (`components/layout/DashboardShell.jsx`) keeps the top bar and sidebar fixed; only the right content area scrolls.

## Structure

```
app/
  (auth)/login/            login page (public)
  (dashboard)/             all protected pages (share the shell via layout.jsx)
    dashboard, sell-now, leads, leads/[id], contests, renewals,
    offline/*, knowledge/*, reports/*, tickets/*, claims/*,
    insurer-id, trainings, courses, profile, irda-commission,
    certificates, po-grid/*, statement, devices
  api/                     one proxy route per data page (40 routes)
components/
  layout/                  Sidebar, Topbar, DashboardShell
  ui/                      Loader, PageHeader, Primitives (Card, Badge, StatCard, EmptyState)
  tables/                  DataTable + StatusCell
  dashboard/               DashboardView, ProductIcon
  leads/                   LeadsView, LeadDetailView
  ListPage.jsx             generic table-driven page used by most routes
lib/
  auth.js, nav.js, api.js, proxy.js, usePageData.js, dummyData.js
middleware.js              route protection
```

## Later: wiring the real backend

In each `app/api/**/route.js`, replace the `proxyResponse(dummyData)` call with a real fetch/DB query that returns the same JSON shape. Nothing on the page side changes.

## White-labeling (rebrand per client)

All brand identity lives in **`lib/brand.js`**. Change these and the whole app updates - name, logo text, tagline, support details, copyright, demo credentials. Nothing in the UI hardcodes a brand.

The **color theme** lives in **`app/globals.css`** under the `:root` tokens (`--brand`, `--brand-dark`, `--brand-light`, etc). Swap those six hex values to re-theme the entire app for a different client. Current theme is Emerald + Slate.

## Complete flows (no dead ends)

- **Sell Now / Dashboard product cards** open a full quote journey at `/quote/[product]`: Details form -> Quotes list -> Review & Pay -> Success (policy number). Component: `components/quote/QuoteFlow.jsx`, API: `app/api/quote/route.js`.
- **Every list row is clickable** and opens a full detail page at `/record/[id]` showing all fields, status, and download/print actions. Component: `components/RecordDetailView.jsx`, API: `app/api/record/[id]/route.js` (resolves any record from any dataset).
- **Leads** open the KYC + payment detail at `/leads/[id]`.
