import { keepPreviousData, queryOptions } from "@tanstack/react-query"
import { fetchCategories, fetchProduct, fetchProducts } from "../api/products"
import { freshness } from "../lib/queryConfig"

// Query-key factory: every key is built here, so keys never get mistyped.
export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  list: (filters) => [...productKeys.lists(), filters],
  details: () => [...productKeys.all, "detail"],
  detail: (id) => [...productKeys.details(), id],
}

export const categoryKeys = {
  all: ["categories"],
}

export function categoriesQuery() {
  return queryOptions({
    queryKey: categoryKeys.all,
    queryFn: fetchCategories,
    ...freshness.categories,
  })
}

export function productListQuery(filters) {
  return queryOptions({
    queryKey: productKeys.list(filters),
    queryFn: () => fetchProducts(filters),
    placeholderData: keepPreviousData,
    ...freshness.productList,
  })
}

// Looks through every cached product list for the product with this id.
function findProductInLists(queryClient, id) {
  const cachedLists = queryClient.getQueriesData({ queryKey: productKeys.lists() })

  for (const [queryKey, data] of cachedLists) {
    const product = data?.products.find((item) => item.id === id)
    if (product) {
      return { product, updatedAt: queryClient.getQueryState(queryKey)?.dataUpdatedAt }
    }
  }

  return undefined
}

export function productDetailQuery(id, queryClient) {
  return queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProduct(id),
    initialData: () => findProductInLists(queryClient, id)?.product,
    initialDataUpdatedAt: () => findProductInLists(queryClient, id)?.updatedAt,
    ...freshness.productDetail,
  })
}