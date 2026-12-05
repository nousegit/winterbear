import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  productIds: string[];
  toggleWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggleWishlist: (productId) => {
        const exists = get().productIds.includes(productId);
        set((state) => ({
          productIds: exists
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId],
        }));
        return !exists;
      },
      removeFromWishlist: (productId) => {
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        }));
      },
      clearWishlist: () => set({ productIds: [] }),
    }),
    {
      name: "winterbear-wishlist-v1",
    }
  )
);
