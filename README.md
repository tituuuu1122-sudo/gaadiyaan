# Gaadiyaan — Used Car Marketplace

A used-car inventory site: browse and filter cars, view full specs, and book a
viewing appointment on WhatsApp. A single admin (dealer) account manages the
inventory.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Supabase (Postgres + Auth)

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/schema.sql` from this repo. It creates the
   `cars`, `car_images`, and `inquiries` tables, sets up row-level security,
   and seeds 6 sample cars.
3. Go to **Authentication → Users** and manually create the one admin/dealer
   account (email + password). There's no public sign-up — this is the only
   login the app recognizes.
4. Go to **Project Settings → API** and copy your project URL, anon key, and
   service role key.

## 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_ADMIN_EMAIL=admin@gaadiyaan.com
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX   # country code + number, no + or spaces
NEXT_PUBLIC_SITE_NAME=Gaadiyaan
```

## 3. Install and run

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Log in at `/admin/login` with the account you
created in step 1.3.

## Project structure

```
src/
  app/
    page.tsx                     Home page (featured cars)
    inventory/page.tsx           Full inventory with filters, sort, pagination
    inventory/[id]/page.tsx      Car detail page + WhatsApp booking
    inventory/[id]/actions.ts    Server action that logs each WhatsApp click
    admin/login/page.tsx         Dealer login
    admin/(protected)/           Everything below requires an authenticated session
      page.tsx                  Dashboard (counts + recent inquiries)
      cars/page.tsx             Car list with inline status change / delete
      cars/new/page.tsx         Add-car form
      cars/[id]/edit/           Edit-car form
      inquiries/page.tsx        Log of every WhatsApp booking click
    admin/actions.ts             Server actions: sign in/out, create/update/delete car
  components/                    CarCard, FilterSidebar, ImageGallery, SpecTable, etc.
  lib/
    supabase/client.ts           Browser Supabase client
    supabase/server.ts           Server Supabase client (Server Components/Actions)
    types.ts, constants.ts, utils.ts
  middleware.ts                  Protects /admin routes, redirects unauthenticated visitors
supabase/schema.sql               Full schema + RLS policies + seed data
```

## Features

- **Real photo uploads** — the admin car form uploads directly to the
  `car-images` Supabase Storage bucket (multi-select, reorder via arrow
  buttons, set-as-cover, remove). `supabase/schema.sql` creates the bucket
  and its RLS policies.
- **Filtering/sorting** run as real Postgres queries (not client-side array
  filtering), so they scale as your inventory grows.
- **WhatsApp booking** — clicking the button opens `wa.me` with a pre-filled
  message and logs an `inquiries` row in the background (non-blocking), so
  you get a CRM-style record even though the conversation itself happens in
  WhatsApp.
- **Wishlist** — heart icon on every car card/detail page, saved to
  `localStorage` per device (no customer login needed). See `/wishlist`.
- **Compare cars** — select up to 3 cars from any listing; a floating bar
  tracks your picks and links to `/compare` for a full side-by-side spec
  table.
- **EMI calculator** — on every car detail page, with adjustable down
  payment %, interest rate, and loan tenure.
- **SEO** — per-car dynamic `<title>`/description, Open Graph + Twitter
  card tags, `Vehicle` JSON-LD structured data, plus `sitemap.xml` and
  `robots.txt` (set `NEXT_PUBLIC_SITE_URL` in your env for correct absolute
  URLs).
- **Admin auth** — a single Supabase Auth user, created manually — there's
  no public sign-up route. `middleware.ts` protects everything under
  `/admin` except `/admin/login`.
- **Sold cars** stay visible in the public inventory with a "Sold" badge
  (and their WhatsApp button disabled) rather than disappearing — change the
  query in `inventory/page.tsx` if you'd rather hide them.

## Still open (natural next steps)

Dark mode, customer accounts, and payment/checkout are intentionally out of
scope per the original spec.
