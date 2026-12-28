# JobQuote MVP — starter project

Responsive web application for independent handymen and small trade businesses to create and track customer estimates.

## Included in this first build

- Dashboard with sample estimates and status summaries.
- New estimate form with customer, project, currency, due date, line items, discount, tax and notes.
- Live estimate preview and total calculations.
- Browser-local draft save for prototype testing.
- Estimate detail page populated with demo records.
- Supabase PostgreSQL schema for profiles, customers, estimates, line items, immutable revisions and subscriptions.
- Row Level Security policies for owner-scoped records.

## Not connected yet (must be completed before production)

- Supabase authentication and cloud persistence.
- Public customer quote links and secure accept/decline flow.
- PDF generation/download and email delivery.
- Subscription checkout/webhooks.
- Customer CRUD, settings, company branding and production error handling.
- Automated tests, accessibility audit, backups and security review.

The UI uses demo data. Do not treat it as a production service or enter real customer information.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
# Add your Supabase project URL and anon key to .env.local (optional for the demo UI)
npm run dev
```

Open http://localhost:3000.

## Configure Supabase

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the project URL and anon/public key into `.env.local`.
4. Implement server-side authentication and replace demo data/localStorage with authenticated Supabase queries before production.

## Suggested next implementation order

1. Supabase Auth (email/password + password reset) and profile onboarding.
2. Persist estimates and line items transactionally; generate revision snapshots.
3. Generate branded PDFs and send them through a transactional email provider.
4. Add signed public quote pages with expiring, unguessable tokens and server-side accept/decline actions.
5. Integrate subscription provider after payment eligibility and tax treatment are confirmed.
6. Add tests, rate limits, audit logging, backups and deploy to production.

## Product decisions

- Initial niche: independent handyman / small trade businesses.
- Initial interface language: English.
- Default currency: USD, selectable per estimate (USD, GBP, EUR, CAD, AUD).
- Product pricing hypothesis: Free / Pro $12 monthly / Business $24 monthly. Validate with paying users before committing.
