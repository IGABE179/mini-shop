import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import ProductCard from "../components/productCard"
import { PAGE_SIZE } from "../api/products"
import { categoriesQuery, productListQuery } from "../queries/productQueries"

export default function ProductList() {
  const [page, setPage] = useState(1)
  const [category, setCategory] = useState("")

  const categories = useQuery(categoriesQuery())
  const products = useQuery(productListQuery({ page, category }))

  function handleCategoryChange(event) {
    setCategory(event.target.value)
    setPage(1)
  }

  const totalPages = products.data ? Math.ceil(products.data.total / PAGE_SIZE) : 1

  return (
    <section>
      <div className="toolbar">
        <h1>Products</h1>
        <select value={category} onChange={handleCategoryChange}>
          <option value="">All categories</option>
          {categories.data?.map((slug) => (
            <option key={slug} value={slug}>
              {slug}
            </option>
          ))}
        </select>
      </div>

      {products.isPending && <p>Loading products...</p>}
      {products.isError && <p className="error">Could not load products.</p>}

      {products.data && (
        <>
          <div className={products.isPlaceholderData ? "grid grid-faded" : "grid"}>
            {products.data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="pagination">
            <button type="button" onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= totalPages || products.isPlaceholderData}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  )
}