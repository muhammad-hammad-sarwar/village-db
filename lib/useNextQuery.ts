import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** "?next=..." from the current URL, to carry over between sign-in and sign-up. */
export function useNextQuery() {
  return useSyncExternalStore(
    subscribe,
    () => {
      const next = new URLSearchParams(window.location.search).get("next");
      return next ? `?next=${encodeURIComponent(next)}` : "";
    },
    () => "",
  );
}
