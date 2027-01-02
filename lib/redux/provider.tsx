"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import BulkDraftInitializer from "@/features/bulkRequests/BulkDraftInitializer";

export default function ReduxProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Provider store={store}>
      <BulkDraftInitializer />
      {children}
    </Provider>
  );
}
