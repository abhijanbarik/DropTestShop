"use client";

import { create } from "zustand";
import { Product } from "@/types";

interface WishlistStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],

  addItem: (product: Product) => {
    set((state) => {
      if (state.items.find((i) => i.id === product.id)) return state;
      return { items: [...state.items, product] };
    });
  },

  removeItem: (productId: string) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    }));
  },

  toggleItem: (product: Product) => {
    const exists = get().items.find((i) => i.id === product.id);
    if (exists) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },

  isWishlisted: (productId: string) => {
    return get().items.some((item) => item.id === productId);
  },

  clearWishlist: () => set({ items: [] }),
}));
