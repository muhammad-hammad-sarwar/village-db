# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Village DB Food Mart

Next.js (App Router) + Supabase e-commerce storefront. Pickup-only orders: the
customer cart is Redux-based, checkout submits product ids + quantities through
a hardened Supabase RPC, and orders are collected in store (no delivery, no
online payment).

## Commands

- `pnpm dev` / `pnpm build` / `pnpm start` — dev server, production build, prod server.
- `pnpm lint` — ESLint (v10, flat config via `eslint-config-next`).
- `pnpm seed:products` — seeds `public.products` via service-role; reads `.env.local`.
- There is no test framework in this repo.
- Package manager is pnpm (`packageManager: pnpm@11.22.0`); don't use npm/yarn here.
- Database schema lives in `supabase/migrations/*.sql` (numbered, applied in order;
  currently: products → orders/order_items → `create_order` RPC → wishlists →
  product_requests → admin order workflow).

## Read this first (Next.js 16)

`AGENTS.md` is auto-maintained by `next dev` and is critical: **this is Next
16, which differs from your training data.** Before writing app-code, read the
relevant guide in `node_modules/next/dist/docs/` (e.g. `app/api-reference/file-conventions/proxy.md`
for route protection). Two conventions that matter most here:

- Root `proxy.ts` replaces the old `middleware.ts` (export `proxy(request)` +
  `config.matcher`). It does Supabase cookie session checks and guards:
  `SIGNED_IN_ONLY` routes redirect to `/sign-in?next=<current path>`;
  `SIGNED_OUT_ONLY` routes redirect to `/dashboard`; `/admin/*` requires a
  staff role claim (`app_metadata.role` in `["staff","admin","owner"]`).
- `cacheComponents: true` (PPR) is on — components that read
  `useSearchParams` or `Date.now()` at prerender time must sit inside a
  `<Suspense>` boundary (see `checkout/page.tsx` and confirmation page).

## Architecture

- **Route groups** (`app/`):
  - `app/(main)` — public storefront: home, `/shop`, `/cart`, `/checkout`,
    `/checkout/confirmation`, `/bulk-orders`. Layout mounts the Redux cart
    (`ReduxProvider` + `CartInitializer` hydrate/persist).
  - `app/(customer)` — auth pages (`/sign-in`, `/sign-up`, password flows)
    and `app/(customer)/(dashboard)` customer area (`/dashboard`, `/orders`,
    `/messages`, `/wishlist`, `/profile`).
  - `app/(admin)/admin/(portal)` — staff portal (separate admin login + role gate).
  - Shared components live in `app/_components/<domain>/` (ui, cart, checkout,
    confirmation, home, admin, auth).
- **Redux cart** (`features/cart/`, `lib/redux/`): slice + memoized selectors
  in `features/cart/`; localStorage persistence (`village-db-cart` key) is a
  `store.subscribe` listener, so `dispatch(clearCart())` automatically clears
  both Redux state and localStorage. Don't add a second cart implementation.
- **Supabase** (`lib/supabase/`): `client.ts` = `createBrowserClient` for
  client components; `server.ts` = `createServerClient` with the
  `next/headers` cookie adapter for server components/route handlers.
  Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- **Order placement — the one write path:** `public.create_order()` RPC
  (migration 003): SECURITY DEFINER, executable only by `authenticated`,
  server-side price/availability lookup from `public.products` (availability
  = `is_active = true`), quantity caps, collision-resistant order number,
  atomic order + items insert, returns
  `{ id, order_number, status: 'pending', total }`. Table-level grants revoke
  direct writes on `orders`/`order_items`; clients only ever send
  `product_id` + `quantity`. **Never trust client-supplied prices.**
- **Money convention:** DB prices are `numeric(10,2)` dollars; the UI
  works in cents via `lib/cart.tsx` `formatMoney(cents)`. Convert with
  `Math.round(price * 100)`.
- **Product model** (`types/product.ts`): text slug ids, `images jsonb`
  array where `images -> 0` is the hero image; cart/checkout fall back to
  `/products/placeholder.webp` when missing.
- **Auth conventions:** unauthenticated redirects preserve the destination
  via the `?next=` param (see `lib/authRedirect.ts` `destinationAfterAuth()`,
  which sanitizes to internal `/…` only; `app/auth/callback/route.ts`
  exchanges the OAuth/code flow and honors it). Customer phone numbers use
  strict 10-digit US input and are stored as +1 E.164
  (`lib/phone.ts` `normalizePhone` / `isValidPhone`).
- **Client-side route guard:** `app/_components/auth/RequireAuth.tsx`
  wraps sensitive forms — `getSession()` on mount + `SIGNED_OUT` listener,
  redirecting to `/sign-in?next=…`. This complements (doesn't replace)
  `proxy.ts`.

## Admin order workflow (migration 006)

- Admin order list + detail pages query Supabase (`lib/adminOrderData.ts`);
  staff reads go through role-scoped RLS SELECT policies. Writes happen only
  via the `SECURITY DEFINER` RPCs `admin_set_order_status`,
  `admin_mark_item_unavailable`, `admin_remove_order_item`,
  `admin_propose_substitution`, `respond_order_substitution`,
  `admin_send_order_message` (staff-gated inside the function body).
- `orders.status` is widened with the portal states; `order_items.available`
  flags items during review; `order_substitutions` + `order_messages` back the
  replacement proposal and the staff/customer thread. An *accepted*
  substitution swaps the line to the replacement product and recomputes totals.
- `lib/adminOrders.ts` + `lib/adminOrderDetails.ts` still export the UI
  status/label types and DB↔UI mappers (`dbStatusToUi`, `uiToDbStatus`,
  `dbReplyState`, `replyStateToDb`) shared by portal and dashboard.
- Admin customer data is served by `app/api/admin/customers/route.ts`. The
  handler checks the staff role and reads profiles, orders, requests, and
  wishlist counts through the signed-in Supabase session and existing RLS.

## Known demo / placeholder areas (out of scope unless asked)

- `/bulk-orders` is a frontend-only form (console.log submit).
- `features/cart/cartSlice.ts` has stray `console.log("Running")` debug lines.
