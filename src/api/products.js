import { request } from "./client"
import { readFavouriteIds, saveFavourite } from "./favourites"

export const PAGE_SIZE = 12

function addFavouriteFlag(product, favouriteIds) {
  return { ...product, isFavourite: favouriteIds.includes(product.id) }
}

export async function fetchProducts({ page, category }) {
  const skip = (page - 1) * PAGE_SIZE
  const path = category
    ? `/products/category/${category}?limit=${PAGE_SIZE}&skip=${skip}`
    : `/products?limit=${PAGE_SIZE}&skip=${skip}`

  const data = await request(path)
  const favouriteIds = readFavouriteIds()

  return {
    ...data,
    products: data.products.map((product) => addFavouriteFlag(product, favouriteIds)),
  }
}

export async function fetchProduct(id) {
  const product = await request(`/products/${id}`)
  return addFavouriteFlag(product, readFavouriteIds())
}

export async function fetchCategories() {
  return request("/products/category-list")
}

export async function updateFavourite({ id, isFavourite }) {
  // Real network call: when you are offline this throws, which triggers the rollback.
  await request(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify({ isFavourite }),
  })
  saveFavourite(id, isFavourite)
  return { id, isFavourite }
}