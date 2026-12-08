# Mini Shop — Caching, Refetching & Stale Data

SheCanCode Advanced Frontend · Week 9, Day 5 classwork: **Tune the mini-shop's cache**.

A small React shop that loads products from the [DummyJSON API](https://dummyjson.com) and uses **TanStack Query (React Query)** to decide how fresh each piece of data must be.

## Features

- **Product list** with category filter and pagination (previous page stays on screen while the next loads)
- **Product detail** page that opens instantly using data already in the list cache (`initialData`)
- **♥ Favourite button** with optimistic update, rollback on error and server sync (`onSettled` invalidation)
- **Order status tracker** that polls every 5 seconds and stops when the order is delivered
- **Freshness policy** per type of data, kept in one file (`src/lib/queryConfig.js`)
- **React Query Devtools** to watch queries move from fresh → stale → inactive → deleted

## Tech stack

- React + Vite
- TanStack Query v5 + Devtools
- React Router
- react-hot-toast

## Getting started

```powershell
git clone https://github.com/IGABE179/mini-shop.git
cd mini-shop
npm install
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`).

## Project structure

```
src/
  api/          fetch functions (DummyJSON, fake favourites store, fake order status)
  lib/          QueryClient and the freshness policy
  queries/      query-key factories and queryOptions
  hooks/        useToggleFavourite (optimistic mutation)
  components/   favouriteButton, productCard, orderStatus
  pages/        productList, productDetail, orderPage
  app.jsx       routes and navigation
  main.jsx      providers (React Query, Router, Toaster, Devtools)
CACHE.md        refetch observations, freshness table and HTTP cache check
```

## Freshness policy

| Data | staleTime | gcTime | Reason |
|---|---|---|---|
| Categories | 1 hour | 24 hours | Reference data, almost never changes |
| Product list | 5 minutes | 10 minutes | Titles, prices and images change slowly |
| Product detail | 30 seconds | 10 minutes | Shows stock, which changes often |
| Order status | 0 + polling every 5 s | 5 minutes | Live data |

## How to test

- **Refetch triggers:** open the Devtools (flower icon), switch browser tabs and come back, and only stale queries refetch.
- **Rollback:** DevTools → Network → **Offline**, then click ♥. The heart flips, then flips back with an error message.
- **Polling:** open **Order status** and watch it move from *placed* to *delivered*, then stop.
- **Instant details:** click a product card. The detail page appears with no loading screen.
- **HTTP cache:** Network tab → **Size** column shows `(memory cache)` / `(disk cache)` for cached files.

## Notes

- DummyJSON does not save changes, so favourites are stored in `localStorage` (`src/api/favourites.js`), which acts as the "server".
- The favourite mutation uses `networkMode: "always"` so it fails when offline (instead of pausing) and the rollback can be seen.

## Author

Olga Igabe — SheCanCode Advanced Program, Igire Rwanda Organization