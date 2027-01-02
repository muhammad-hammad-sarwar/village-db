import { store } from "@/lib/redux/store";
import { resetDraft } from "./bulkRequestsSlice";

export const DRAFT_KEY = "village-db:bulk-draft";

// Uses the store directly: sign-out buttons also render outside the Redux provider.
export function clearBulkDraft() {
  store.dispatch(resetDraft());
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Storage blocked: nothing was saved.
  }
}
