import { queryOptions } from "@tanstack/react-query"
import { fetchOrderStatus } from "../api/orders"
import { freshness } from "../lib/queryConfig"

export const orderKeys = {
  all: ["orders"],
  status: (orderId) => [...orderKeys.all, orderId, "status"],
}

export function orderStatusQuery(orderId) {
  return queryOptions({
    queryKey: orderKeys.status(orderId),
    queryFn: () => fetchOrderStatus(orderId),
    staleTime: freshness.orderStatus.staleTime,
    gcTime: freshness.orderStatus.gcTime,
    // Poll every 5 seconds, stop once the order is delivered.
    refetchInterval: (query) =>
      query.state.data?.status === "delivered" ? false : freshness.orderStatus.pollInterval,
    // Pause polling when the tab is hidden (saves battery and data).
    refetchIntervalInBackground: false,
  })
}