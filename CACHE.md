# Mini Shop — Cache Notes

## 1. Observing refetches and their triggers

Watched with React Query Devtools (flower icon, bottom of the page) and the Network tab.

| Action | What refetched | Trigger | Why |
|---|---|---|---|
| First load of `/` | `["categories"]`, `["products","list",{page:1,category:""}]` | mount (no cache yet) | Nothing in the cache, so both queries fetch. |
| Open a product, go back within 5 min | nothing | — | The list is still **fresh** (staleTime 5 min), so it comes from memory with no request. |
| Open the same product again after 30 s | `["products","detail",id]` | mount | The detail is **stale** after 30 s, so it shows cached data and refetches in the background. |
| Switch to another browser tab and back | only stale queries (detail after 30 s, order status) | window focus | `refetchOnWindowFocus: true`. Fresh queries are skipped. |
| DevTools → Network → Offline, then Online | stale queries | reconnect | `refetchOnReconnect: true`: data may have changed while offline. |
| Stay on `/order` | `["orders",1024,"status"]` every 5 s | interval | `refetchInterval` polling, stops at "delivered". |
| Click ♥ | product lists + that product's detail | invalidation | `onSettled` calls `invalidateQueries`. |
| Leave a page for over 10 min | query disappears from Devtools | garbage collection | It was **inactive** longer than its gcTime. |

## 2. Freshness policy

Implemented in `src/lib/queryConfig.js`, used by the `queryOptions` in `src/queries/`.

| Query | Key | staleTime | gcTime | Reason |
|---|---|---|---|---|
| Categories | `["categories"]` | 1 hour | 24 hours | Reference data, almost never changes. |
| Product list | `["products","list",filters]` | 5 minutes | 10 minutes | Titles, prices and images change slowly. |
| Product detail | `["products","detail",id]` | 30 seconds | 10 minutes | Shows stock, which changes often. |
| Order status | `["orders",id,"status"]` | 0 | 5 minutes | Live data, kept fresh by polling every 5 s. |
| Defaults (anything else) | — | 30 seconds | 5 minutes | Safe middle ground; override per query. |

## 3. Polling

`src/queries/orderQueries.js` polls every 5 s and returns `false` from `refetchInterval` once the status is "delivered". `refetchIntervalInBackground: false` pauses polling when the tab is hidden. The fake API in `src/api/orders.js` moves one step forward on every call: placed → packed → shipped → out for delivery → delivered.

## 4. Optimistic favourite

`src/hooks/useToggleFavourite.js`: cancelQueries → snapshot → optimistic change in every list cache and the detail cache → rollback in `onError` → invalidate in `onSettled`.

Testing the rollback: DevTools → Network → Offline, click ♥. The heart fills, the request fails, the heart empties again and an error toast appears.

The mutation uses `networkMode: "always"`. Without it, React Query **pauses** mutations while offline instead of failing them, so the rollback would never run.

DummyJSON does not save changes, so `src/api/favourites.js` stores favourite ids in localStorage and acts as the "server". This keeps the ♥ correct after `onSettled` refetches.

## 5. Instant details

`productDetailQuery` uses `initialData` taken from any cached product list, and `initialDataUpdatedAt` from that list's `dataUpdatedAt`. Clicking a card shows the product at once. React Query only refetches if the list data is older than the detail's 30 s staleTime.

## 6. HTTP cache check

In the Network tab (with "Disable cache" unticked), reload the page and check the **Size** column:

| Response | Size column | Why |
|---|---|---|
| Vite pre-bundled packages (`node_modules/.vite/deps/react-dom_client.js`, `@tanstack_react-query.js`) | (memory cache) | Vite serves them with a long `Cache-Control: max-age` plus `immutable`. |
| Product thumbnails from `cdn.dummyjson.com` (after going back to the list) | (memory cache) or (disk cache) | Images come from DummyJSON's CDN, which allows browsers to cache them. |
| Fonts/images seen earlier in the session | (disk cache) | Stored on disk by the browser HTTP cache. |

To read a header: click a response → **Headers** → **Response Headers** → `Cache-Control`. Compare a Vite deps file with a `dummyjson.com/products` API response.