import { useParams, Link } from "react-router-dom"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import FavouriteButton from "../components/favouriteButton"
import { productDetailQuery } from "../queries/productQueries"

export default function ProductDetail() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const { data: product, isPending, isError, isFetching } = useQuery(
    productDetailQuery(Number(id), queryClient),
  )

  if (isPending) return <p>Loading product...</p>
  if (isError) return <p className="error">Could not load this product.</p>

  return (
    <section className="detail">
      <Link to="/">← Back to products</Link>
      <div className="detail-body">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <div className="detail-title">
            <h1>{product.title}</h1>
            <FavouriteButton product={product} />
          </div>
          <p className="price">${product.price}</p>
          <p>{product.description}</p>
          <p>In stock: {product.stock}</p>
          <p className="muted">Category: {product.category}</p>
          {isFetching && <p className="muted">Refreshing details...</p>}
        </div>
      </div>
    </section>
  )
}