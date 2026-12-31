import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/lib/redux/store";
import type { CartItem } from "./cartSlice";

/**
 * Base selector - returns the cart items array
 */
export const selectCartItems = (state: RootState) => state.cart.items;

/**
 * Returns true once the cart has finished hydrating from localStorage
 */
export const selectCartIsHydrated = (state: RootState) => state.cart.hydrated;

/**
 * Returns the total quantity of all items in the cart
 * Sum of individual product quantities (not number of unique products)
 */
export const selectCartTotalQuantity = createSelector([selectCartItems], (items: CartItem[]) =>
  items.reduce((total, item) => total + item.quantity, 0)
);

/**
 * Returns the cart subtotal (sum of price * quantity for all items)
 */
export const selectCartSubtotal = createSelector([selectCartItems], (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
);

/**
 * Returns the cart item for a specific product ID, or undefined if not in cart
 */
export const selectCartItemById = createSelector(
  [selectCartItems, (state: RootState, productId: string) => productId],
  (items: CartItem[], productId: string) => items.find((item) => item.product.id === productId)
);

/**
 * Returns the quantity of a specific product in the cart (0 if not in cart)
 */
export const selectCartItemQuantity = createSelector(
  [selectCartItemById],
  (item: CartItem | undefined) => item?.quantity ?? 0
);

/**
 * Returns true if a specific product is in the cart
 */
export const selectIsInCart = createSelector(
  [selectCartItemById],
  (item: CartItem | undefined) => item !== undefined
);

/**
 * Returns the number of unique products in the cart
 */
export const selectCartUniqueCount = createSelector([selectCartItems], (items: CartItem[]) =>
  items.length
);