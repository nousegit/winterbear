import { create } from "zustand";
import type { Product } from "../types/store";

interface ToastMessage {
  id: number;
  text: string;
}

interface UiState {
  toast: ToastMessage | null;
  quickViewProduct: Product | null;
  cartDrawerOpen: boolean;
  showToast: (text: string) => void;
  clearToast: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUiStore = create<UiState>((set) => ({
  toast: null,
  quickViewProduct: null,
  cartDrawerOpen: false,
  showToast: (text) => {
    if (toastTimer) clearTimeout(toastTimer);
    const id = Date.now();
    set({ toast: { id, text } });
    toastTimer = setTimeout(() => {
      set((state) => (state.toast?.id === id ? { toast: null } : state));
    }, 3200);
  },
  clearToast: () => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: null });
  },
  openQuickView: (product) => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),
  openCartDrawer: () => set({ cartDrawerOpen: true }),
  closeCartDrawer: () => set({ cartDrawerOpen: false }),
}));
