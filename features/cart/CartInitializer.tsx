"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/lib/redux/hooks";
import { hydrateCart } from "./cartSlice";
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

    // Set up persistence listener for future changes
    const unsubscribe = createCartPersistenceListener(store);

    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return null; // This component doesn't render anything
}
