"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/lib/redux/hooks";
import { hydrateCart, markCartHydrated } from "./cartSlice";
import {
  loadCartFromStorage,
  createCartPersistenceListener,
} from "./cartStorage";
import { store } from "@/lib/redux/store";

export default function CartInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Load cart from localStorage on initial mount
    const savedItems = loadCartFromStorage();
    if (savedItems.length > 0) {
      dispatch(hydrateCart(savedItems));
    }
    // Always mark hydration complete so the badge loading state ends
    // even when there are no saved items
    dispatch(markCartHydrated());

    // Set up persistence listener for future changes
    const unsubscribe = createCartPersistenceListener(store);

    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return null; // This component doesn't render anything
}
