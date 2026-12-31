import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  hydrated: boolean;
}

const initialState: CartState = {
  items: [],
  hydrated: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const product = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id,
      );

      if (existingIndex >= 0) {
        state.items[existingIndex].quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }
    },

    removeFromCart(state, action: PayloadAction<string>) {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.product.id !== productId);
    },

    incrementQuantity(state, action: PayloadAction<string>) {
      const productId = action.payload;
      const item = state.items.find((item) => item.product.id === productId);
      if (item) {
        item.quantity += 1;
      }
    },

    decrementQuantity(state, action: PayloadAction<string>) {
      console.log("Running");
      const productId = action.payload;
      const index = state.items.findIndex(
        (item) => item.product.id === productId,
      );
      if (index >= 0) {
        if (state.items[index].quantity <= 1) {
          state.items.splice(index, 1);
        } else {
          state.items[index].quantity -= 1;
        }
      }
    },

    clearCart(state) {
      console.log("Running");
      state.items = [];
      console.log(state.items);
    },

    hydrateCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
      state.hydrated = true;
    },

    markCartHydrated(state) {
      state.hydrated = true;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
  hydrateCart,
  markCartHydrated,
} = cartSlice.actions;

export default cartSlice.reducer;
