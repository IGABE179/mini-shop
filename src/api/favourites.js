// DummyJSON does not save changes, so this file acts as our "server database"
// for favourites. It keeps the favourite product ids in localStorage.
const STORAGE_KEY = "mini-shop-favourites"

export function readFavouriteIds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function saveFavourite(id, isFavourite) {
  const ids = readFavouriteIds().filter((savedId) => savedId !== id)
  const nextIds = isFavourite ? [...ids, id] : ids
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds))
}