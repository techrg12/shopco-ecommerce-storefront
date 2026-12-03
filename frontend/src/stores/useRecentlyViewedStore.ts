import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RecentlyViewedState } from "../types/Products";

const MAX_RECENTLY_VIEWED = 8;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
    persist(
        (set) => ({
            ids: [],
            addRecentlyViewed: (id) => set((state) => ({
                ids: [id, ...state.ids.filter((viewedId) => viewedId !== id)].slice(0, MAX_RECENTLY_VIEWED)
            }))
        }),
        { name: "recently_viewed_storage" }
    )
)
