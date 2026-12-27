/**
 * Reduce free-text search input to a PostgREST-safe value before it is
 * interpolated into an `.or("...ilike...")` filter.
 *
 * PostgREST filters are not SQL, but arbitrary text can carry PostgREST
 * syntax (commas, quotes, `%`/`_` wildcards, backslashes, parentheses).
 * The allowlist below keeps letters, digits, spaces and the two characters
 * meaningful for email search; everything else — including every PostgREST
 * metacharacter — is removed.
 */
export function safeSearchQuery(raw: string): string {
  return raw
    .replace(/[^A-Za-z0-9 .@]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 64);
}
