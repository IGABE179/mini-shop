// Freshness policy for the mini-shop. One place, so the team can review it.
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE

export const defaultQueryOptions = {
  staleTime: 30 * SECOND,
  gcTime: 5 * MINUTE,
  refetchOnMount: true,
  refetchOnWindowFocus: true,
  refetchOnReconnect: true,
  retry: 1,
}

export const freshness = {
  // Static reference data: categories almost never change.
  categories: { staleTime: HOUR, gcTime: 24 * HOUR },
  // Slowly changing: titles, prices and images change rarely.
  productList: { staleTime: 5 * MINUTE, gcTime: 10 * MINUTE },
  // Detail page shows stock, which changes often.
  productDetail: { staleTime: 30 * SECOND, gcTime: 10 * MINUTE },
  // Live data: always stale, kept fresh by polling.
  orderStatus: { staleTime: 0, gcTime: 5 * MINUTE, pollInterval: 5 * SECOND },
}