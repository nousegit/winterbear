import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product, StoreOrder } from "../types/store";
import { getCartItemKey } from "../utils/format";

interface CartState {
  items: CartItem[];
  lastOrder: StoreOrder | null;
  addItem: (
    product: Product,
    options?: {
      quantity?: number;
      selectedSize?: string;
      selectedColor?: string;
    }
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  setLastOrder: (order: StoreOrder) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      lastOrder: null,
      addItem: (product, options = {}) => {
        const qty = Math.max(1, options.quantity ?? 1);
        const defaultSize =
          options.selectedSize ?? product.variants?.sizes?.[0]?.label;
        const defaultColor =
          options.selectedColor ?? product.variants?.colors?.[0]?.label;
        const key = getCartItemKey(product.id, defaultSize, defaultColor);

        set((state) => {
          const existing = state.items.find((item) => item.key === key);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + qty }
                  : item
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                key,
                productId: product.id,
                quantity: qty,
                selectedSize: defaultSize,
                selectedColor: defaultColor,
              },
            ],
          };
        });
      },
      updateQuantity: (key, quantity) => {
        set((state) => {
          if (quantity < 1) {
            return {
              items: state.items.filter((item) => item.key !== key),
            };
          }
          return {
            items: state.items.map((item) =>
              item.key === key ? { ...item, quantity } : item
            ),
          };
        });
      },
      removeItem: (key) => {
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        }));
      },
      clearCart: () => set({ items: [] }),
      setLastOrder: (order) => set({ lastOrder: order }),
    }),
    {
      name: "winterbear-cart-v3",
    }
  )
);

export function getTotalCartQuantity(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
