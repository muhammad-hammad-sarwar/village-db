import type { CartItem } from "./cartSlice";

const STORAGE_KEY = "village-db-cart";

/**
 * Check if we're running in a browser environment
 */
const isBrowser = () => typeof window !== "undefined";

/**
 * Save cart items to localStorage
 * Only runs on client side
 */
export function saveCartToStorage(items: CartItem[]): void {
  if (!isBrowser()) return;

  try {
    const data = JSON.stringify(items);
    localStorage.setItem(STORAGE_KEY, data);
  } catch (error) {
    console.error("Failed to save cart to localStorage:", error);
  }
}

/**
 * Load cart items from localStorage
 * Returns empty array if not in browser, no data, or malformed data
 */
export function loadCartFromStorage(): CartItem[] {
  if (!isBrowser()) return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];

    const parsed = JSON.parse(data);

    // Validate the structure
    if (!Array.isArray(parsed)) {
      console.warn("Invalid cart data in localStorage, clearing...");
      clearCartStorage();
      return [];
    }

    // Validate each item has required fields
    const validItems = parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item === "object" &&
        typeof item.quantity === "number" &&
        item.quantity > 0 &&
        item.product &&
        typeof item.product === "object" &&
        typeof item.product.id === "string",
    );

    if (validItems.length !== parsed.length) {
      console.warn("Some cart items were invalid and have been removed");
    }

    return validItems;
  } catch (error) {
    console.error("Failed to load cart from localStorage:", error);
    clearCartStorage();
    return [];
  }
}

/**
 * Clear cart from localStorage
 */
export function clearCartStorage(): void {
  if (!isBrowser()) return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear cart from localStorage:", error);
  }
}

/**
 * Subscribe to Redux store changes and persist to localStorage
 * Call this once on client-side initialization
 */

export function createCartPersistenceListener(store: {
  subscribe: (listener: () => void) => () => void;
  getState: () => { cart: { items: CartItem[] } };
}): () => void {
  if (!isBrowser()) return () => {};

  // Get the actual initial state, including hydrated items
  let previousItems = store.getState().cart.items;

  return store.subscribe(() => {
    const currentItems = store.getState().cart.items;

    if (currentItems !== previousItems) {
      if (currentItems.length === 0) {
        clearCartStorage();
      } else {
        saveCartToStorage(currentItems);
      }

      previousItems = currentItems;
    }
  });
}
