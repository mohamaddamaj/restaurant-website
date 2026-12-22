export type CartLine = { id: string; name: string; price: number; qty: number };

const STORAGE_KEY = "bella-vista-cart";
const listeners = new Set<() => void>();

// Stable, shared empty reference so server/initial snapshots don't change identity.
const EMPTY: CartLine[] = [];

// Cached snapshot. useSyncExternalStore requires getSnapshot to return a
// referentially stable value unless the store actually changed, otherwise it
// throws "The result of getServerSnapshot should be cached" / infinite loops.
let cache: CartLine[] | null = null;

export function subscribeCart(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach((l) => l());
}

function readStorage(): CartLine[] {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed : EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Referentially-stable snapshot for useSyncExternalStore (client). */
export function getCartSnapshot(): CartLine[] {
  if (cache === null) cache = readStorage();
  return cache;
}

/** Referentially-stable snapshot for the server / initial render. */
export function getServerCartSnapshot(): CartLine[] {
  return EMPTY;
}

/** Reads the current cart contents directly (non-reactive). */
export function loadCart(): CartLine[] {
  return getCartSnapshot();
}

export function saveCart(cart: CartLine[]) {
  cache = cart;
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  notify();
}

export function clearCart() {
  saveCart([]);
}
