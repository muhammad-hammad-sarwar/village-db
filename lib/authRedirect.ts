const DEFAULT_DESTINATION = "/dashboard";

export function destinationAfterAuth() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : DEFAULT_DESTINATION;
}