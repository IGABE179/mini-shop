import OrderStatus from "../components/orderStatus"

export default function OrderPage() {
  return (
    <section>
      <h1>Track your order</h1>
      <OrderStatus orderId={1024} />
    </section>
  )
}