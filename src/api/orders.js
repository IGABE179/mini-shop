// Fake order status API. Every call moves the order one step forward,
// so polling shows the status progressing until it is "delivered".
export const ORDER_STATUSES = ["placed", "packed", "shipped", "out for delivery", "delivered"]

const checkCounts = {}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchOrderStatus(orderId) {
  await wait(300)
  const count = checkCounts[orderId] ?? 0
  checkCounts[orderId] = count + 1

  const step = Math.min(count, ORDER_STATUSES.length - 1)
  return {
    orderId,
    status: ORDER_STATUSES[step],
    checkedAt: new Date().toLocaleTimeString(),
  }
}

export function resetOrder(orderId) {
  checkCounts[orderId] = 0
}