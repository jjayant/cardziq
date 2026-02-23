# CardzIQ — India's Credit Card Intelligence Layer

Next.js 14 web app that recommends the best credit cards based on your spending. 30+ Indian cards, real math.

## Quick Start

```bash
npm install
cp .env.local.example .env.local   # fill in Supabase keys
npm run dev                         # http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel
```

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Set Up Supabase

1. Create project at supabase.com
2. Run `supabase/migrations/001_core_schema.sql` in SQL Editor
3. Copy URL + anon key to `.env.local`

Creates 8 tables, `fn_simulate_best_cards()` RPC, RLS policies, and analytics views.

## Architecture

```
src/app/page.tsx              → Homepage (Hero + Simulator + Cards + Waitlist)
src/components/simulator/     → Spend inputs, presets, sliders, live preview, results
src/components/cards/         → Devaluation banner with modals
src/data/cards.ts             → 30+ card database (moves to Supabase)
src/lib/simulator.ts          → Reward calculation engine
supabase/migrations/          → PostgreSQL schema
```

## 30+ Cards Tracked

HDFC (Infinia, Regalia, Millennia, Swiggy, Diners Black, Tata Neu) · SBI (Cashback, BPCL, ELITE, SimplyCLICK) · ICICI (Amazon Pay, Coral, Rubyx, Sapphiro) · Axis (Ace, Atlas, Flipkart, Airtel) · IDFC First (Wealth, Classic) · Yes Kiwi · HSBC Live+ · Amex (Platinum Travel, MRCC, SmartEarn) · AU LIT · OneCard · Scapia · Kotak 811 · SC Ultimate · BOB Easy RuPay
