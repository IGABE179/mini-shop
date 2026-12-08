import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { updateFavourite } from "../api/products"
import { productKeys } from "../queries/productQueries"

export function useToggleFavourite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateFavourite,
    // Run even when offline, so the request fails and we can see the rollback.
    networkMode: "always",

    onMutate: async ({ id, isFavourite }) => {
      // 1. Stop in-flight refetches from overwriting our optimistic change.
      await queryClient.cancelQueries({ queryKey: productKeys.all })

      // 2. Snapshot the current list and detail caches.
      const previousLists = queryClient.getQueriesData({ queryKey: productKeys.lists() })
      const previousDetail = queryClient.getQueryData(productKeys.detail(id))

      // 3. Optimistic change in every cached list (new objects, no mutation).
      queryClient.setQueriesData({ queryKey: productKeys.lists() }, (old) =>
        old
          ? {
              ...old,
              products: old.products.map((product) =>
                product.id === id ? { ...product, isFavourite } : product,
              ),
            }
          : old,
      )

      // ...and in the detail cache.
      queryClient.setQueryData(productKeys.detail(id), (old) =>
        old ? { ...old, isFavourite } : old,
      )

      // 4. Return the snapshot as context for the rollback.
      return { previousLists, previousDetail }
    },

    onError: (_error, { id }, context) => {
      // 5. Roll back to the snapshot.
      context?.previousLists.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data)
      })
      if (context?.previousDetail) {
        queryClient.setQueryData(productKeys.detail(id), context.previousDetail)
      }
      toast.error("Couldn't update your favourites. Please try again.")
    },

    onSettled: (_data, _error, { id }) => {
      // 6. Sync with the server either way.
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      queryClient.invalidateQueries({ queryKey: productKeys.detail(id) })
    },
  })
}