"use client";

import { create } from "zustand";
import type { MenuItemOptionDTO, Station } from "@/lib/types";

export type CartOption = {
  optionId?: string;
  menuItemOptionId?: string;
  name: string;
  nameSnapshot: string;
  price: number;
  priceSnapshot: number;
  type?: MenuItemOptionDTO["type"];
};

export type CartItem = {
  cartItemId: string;
  cartId: string;
  menuItemId: string;
  name: string;
  nameSnapshot: string;
  price: number;
  priceSnapshot: number;
  quantity: number;
  imageUrl?: string | null;
  weight?: string | null;
  allergens: string[];
  station: Station;
  note?: string;
  selectedOptions: CartOption[];
  options: CartOption[];
};

type AddCartItem = {
  menuItemId: string;
  name?: string;
  nameSnapshot?: string;
  price?: number;
  priceSnapshot?: number;
  quantity?: number;
  imageUrl?: string | null;
  weight?: string | null;
  allergens?: string[] | string | null;
  station: Station;
  note?: string;
  selectedOptions?: Partial<CartOption>[];
  options?: Partial<CartOption>[];
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: AddCartItem, selectedOptions?: Partial<CartOption>[], note?: string) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateNote: (cartItemId: string, note: string) => void;
  clearCart: () => void;
  clear: () => void;
  getSubtotal: () => number;
  getItemCount: () => number;
  getItemTotal: (cartItemId: string) => number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

function normalizeAllergens(value: AddCartItem["allergens"]) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeOptions(options: Partial<CartOption>[] = []): CartOption[] {
  return options.map((option) => {
    const name = option.name ?? option.nameSnapshot ?? "Doplnok";
    const price = Number(option.price ?? option.priceSnapshot ?? 0);

    return {
      optionId: option.optionId ?? option.menuItemOptionId,
      menuItemOptionId: option.menuItemOptionId ?? option.optionId,
      name,
      nameSnapshot: name,
      price,
      priceSnapshot: price,
      type: option.type,
    };
  });
}

function itemUnitTotal(item: CartItem) {
  return item.price + item.selectedOptions.reduce((sum, option) => sum + option.price, 0);
}

function sameCartConfiguration(item: CartItem, candidate: CartItem) {
  const itemOptionIds = item.selectedOptions.map((option) => option.optionId ?? option.name).sort();
  const candidateOptionIds = candidate.selectedOptions.map((option) => option.optionId ?? option.name).sort();

  return (
    item.menuItemId === candidate.menuItemId &&
    (item.note ?? "") === (candidate.note ?? "") &&
    JSON.stringify(itemOptionIds) === JSON.stringify(candidateOptionIds)
  );
}

function createCartItem(
  item: AddCartItem,
  selectedOptions?: Partial<CartOption>[],
  note?: string,
): CartItem {
  const price = Number(item.price ?? item.priceSnapshot ?? 0);
  const name = item.name ?? item.nameSnapshot ?? "Položka";
  const options = normalizeOptions(selectedOptions ?? item.selectedOptions ?? item.options);
  const cartItemId = crypto.randomUUID();

  return {
    cartItemId,
    cartId: cartItemId,
    menuItemId: item.menuItemId,
    name,
    nameSnapshot: name,
    price,
    priceSnapshot: price,
    quantity: item.quantity ?? 1,
    imageUrl: item.imageUrl,
    weight: item.weight,
    allergens: normalizeAllergens(item.allergens),
    station: item.station,
    note: note ?? item.note,
    selectedOptions: options,
    options,
  };
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (item, selectedOptions, note) =>
    set((state) => {
      const nextItem = createCartItem(item, selectedOptions, note);
      const existing = state.items.find((candidate) => sameCartConfiguration(candidate, nextItem));

      if (existing) {
        return {
          isOpen: true,
          items: state.items.map((candidate) =>
            candidate.cartItemId === existing.cartItemId
              ? { ...candidate, quantity: candidate.quantity + nextItem.quantity }
              : candidate,
          ),
        };
      }

      return { isOpen: true, items: [...state.items, nextItem] };
    }),
  removeItem: (cartItemId) =>
    set((state) => ({
      items: state.items.filter((item) => item.cartItemId !== cartItemId && item.cartId !== cartItemId),
    })),
  updateQuantity: (cartItemId, quantity) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((item) => item.cartItemId !== cartItemId && item.cartId !== cartItemId)
          : state.items.map((item) =>
              item.cartItemId === cartItemId || item.cartId === cartItemId
                ? { ...item, quantity: Math.min(20, quantity) }
                : item,
            ),
    })),
  updateNote: (cartItemId, note) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.cartItemId === cartItemId || item.cartId === cartItemId ? { ...item, note } : item,
      ),
    })),
  clearCart: () => set({ items: [], isOpen: false }),
  clear: () => get().clearCart(),
  getSubtotal: () => get().items.reduce((sum, item) => sum + itemUnitTotal(item) * item.quantity, 0),
  getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  getItemTotal: (cartItemId) => {
    const item = get().items.find((candidate) => candidate.cartItemId === cartItemId || candidate.cartId === cartItemId);
    return item ? itemUnitTotal(item) * item.quantity : 0;
  },
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
}));

export function useCartTotals() {
  const items = useCart((state) => state.items);
  const subtotal = items.reduce((sum, item) => sum + itemUnitTotal(item) * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return { subtotal, count };
}
