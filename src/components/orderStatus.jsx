import { useQuery } from "@tanstack/react-query"
import { ORDER_STATUSES, resetOrder } from "../api/orders"
import { orderStatusQuery } from "../queries/orderQueries"

export default function OrderStatus({ orderId }) {
  const { data, isPending, isError, isFetching, refetch } = useQuery(orderStatusQuery(orderId))

  function handleRestart() {
    resetOrder(orderId)
    refetch()
  }

  if (isPending) return <p>Loading order status...</p>
  if (isError) return <p className="error">Could not load the order status.</p>

  const currentStep = ORDER_STATUSES.indexOf(data.status)
  const isDelivered = data.status === "delivered"

  return (
    <div className="order">
      <h2>Order #{data.orderId}</h2>
      <ol className="steps">
        {ORDER_STATUSES.map((status, index) => (
          <li key={status} className={index <= currentStep ? "step step-done" : "step"}>
            {status}
          </li>
        ))}
      </ol>
      <p>
        Last checked at {data.checkedAt} {isFetching && <span className="muted">(checking...)</span>}
      </p>
      <p className="muted">
        {isDelivered ? "Delivered — polling stopped." : "Checking every 5 seconds..."}
      </p>
      {isDelivered && (
        <button type="button" onClick={handleRestart}>
          Restart demo
        </button>
      )}
    </div>
  )
}