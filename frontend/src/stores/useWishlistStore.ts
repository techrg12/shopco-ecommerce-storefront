import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WishlistState } from "../types/Products";

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            ids: [],
            // Returns true when the product was added, false when it was removed.
            toggleWishlist: (id) => {
                const isSaved = get().ids.includes(id);
                set((state) => ({
                    ids: isSaved ? state.ids.filter((savedId) => savedId !== id) : [id, ...state.ids]
                }));
                return !isSaved;
            }
        }),
        { name: "wishlist_storage" }
    )
)
