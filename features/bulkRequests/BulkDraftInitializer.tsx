"use client";

import { useEffect } from "react";
import { store } from "@/lib/redux/store";
import { hydrateDraft } from "./bulkRequestsSlice";
import { DRAFT_KEY } from "./clearDraft";

const TTL = 24 * 60 * 60 * 1000;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
    return saved && Date.now() - saved.savedAt < TTL ? saved.draft : null;
  } catch {
    return null;
  }
}

export default function BulkDraftInitializer() {
  useEffect(() => {
    store.dispatch(hydrateDraft(load()));
    let previous = store.getState().bulkRequests;

    return store.subscribe(() => {
      const current = store.getState().bulkRequests;
      if (current === previous) return;
      previous = current;
      const { hydrated: _, ...draft } = current;
      void _;
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), draft }));
      } catch {
        // Storage full or blocked: the draft stays in memory only.
      }
    });
  }, []);

  return null;
}
