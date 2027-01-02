import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { BulkDraft, BulkDraftItem } from "@/types/bulkRequests";

const emptyItem = (id: string): BulkDraftItem => ({
  id, name: "", category: "", quantity: "1", unit: "",
});

type State = BulkDraft & { hydrated: boolean };

// Fixed first id so server and client render the same markup.
const initialState: State = {
  fullName: "", phone: "", email: "", organization: "", notes: "",
  items: [emptyItem("first")],
  hydrated: false,
};

const slice = createSlice({
  name: "bulkRequests",
  initialState,
  reducers: {
    setField(
      state,
      { payload }: PayloadAction<{ field: Exclude<keyof BulkDraft, "items">; value: string }>,
    ) {
      state[payload.field] = payload.value;
    },
    addItem: {
      reducer(state, { payload }: PayloadAction<string>) {
        if (state.items.length < 50) state.items.push(emptyItem(payload));
      },
      prepare: () => ({ payload: nanoid() }),
    },
    updateItem(
      state,
      { payload }: PayloadAction<{ id: string; field: Exclude<keyof BulkDraftItem, "id">; value: string }>,
    ) {
      const item = state.items.find((i) => i.id === payload.id);
      if (item) item[payload.field] = payload.value;
    },
    removeItem(state, { payload }: PayloadAction<string>) {
      if (state.items.length > 1) {
        state.items = state.items.filter((i) => i.id !== payload);
      }
    },
    hydrateDraft(state, { payload }: PayloadAction<BulkDraft | null>) {
      Object.assign(state, payload, { hydrated: true });
    },
    resetDraft: () => ({ ...initialState, hydrated: true }),
  },
});

export const { setField, addItem, updateItem, removeItem, hydrateDraft, resetDraft } =
  slice.actions;
export default slice.reducer;
