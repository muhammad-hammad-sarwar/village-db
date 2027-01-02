import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/features/cart/cartSlice";
import bulkRequestsReducer from "@/features/bulkRequests/bulkRequestsSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    bulkRequests: bulkRequestsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
