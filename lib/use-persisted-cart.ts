"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  type CartLine,
  getCartSnapshot,
  getServerCartSnapshot,
  loadCart,
  saveCart,
  subscribeCart,
} from "@/lib/cart";

export function usePersistedCart() {
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, getServerCartSnapshot);

  const setCart = useCallback((updater: (prev: CartLine[]) => CartLine[]) => {
    saveCart(updater(loadCart()));
  }, []);

  return [cart, setCart] as const;
}
