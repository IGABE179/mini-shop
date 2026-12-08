import { Link } from "react-router-dom"
import FavouriteButton from "./favouriteButton"

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="card">
      <img src={product.thumbnail} alt={product.title} />
      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="price">${product.price}</p>
      </div>
      <FavouriteButton product={product} />
    </Link>
  )
}