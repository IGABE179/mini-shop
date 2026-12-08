import { NavLink, Route, Routes } from "react-router-dom"
import ProductList from "./pages/productList"
import ProductDetail from "./pages/productDetail"
import OrderPage from "./pages/orderPage"

export default function App() {
  return (
    <>
      <header className="nav">
        <span className="logo">Mini Shop</span>
        <nav>
          <NavLink to="/" end>
            Products
          </NavLink>
          <NavLink to="/order">Order status</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/order" element={<OrderPage />} />
        </Routes>
      </main>
    </>
  )
}