import { create } from "zustand";
import { CartItem } from "@/lib/types/cart";
import { Product } from "@/lib/types/product";

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],

  addItem: (product, quantity = 1) =>
    set((state) => {
      const existente = state.items.find((i) => i.product.id === product.id);

      if (existente) {
        const nuevaCantidad = Math.min(existente.quantity + quantity, product.stock);
        if (nuevaCantidad === existente.quantity) return state;
        return {
          items: state.items.map((i) =>
            i.product.id === product.id ? { ...i, quantity: nuevaCantidad } : i
          ),
        };
      }

      return { items: [...state.items, { product, quantity: Math.min(quantity, product.stock) }] };
    }),

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((i) => i.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      ),
    })),

  clearCart: () => set({ items: [] }),
}));
