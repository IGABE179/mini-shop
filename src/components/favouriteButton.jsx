import { useToggleFavourite } from "../hooks/useToggleFavourite"

export default function FavouriteButton({ product }) {
  const toggleFavourite = useToggleFavourite()

  function handleClick(event) {
    event.preventDefault()
    toggleFavourite.mutate({ id: product.id, isFavourite: !product.isFavourite })
  }

  return (
    <button
      type="button"
      className={product.isFavourite ? "heart heart-on" : "heart"}
      onClick={handleClick}
      aria-label={product.isFavourite ? "Remove from favourites" : "Add to favourites"}
    >
      {product.isFavourite ? "♥" : "♡"}
    </button>
  )
}