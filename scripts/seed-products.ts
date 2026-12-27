#!/usr/bin/env tsx
/**
 * Seed static product data into Supabase. SERVER-ONLY.
 *
 *   Run:  pnpm seed:products   (or: npx tsx scripts/seed-products.ts)
 *
 * Reads server-side env vars SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. The
 * script loads `.env.local` itself (Next.js does not auto-load it for a
 * standalone tsx process). The service-role key is read ONLY here, on the
 * server, and is never prefixed with NEXT_PUBLIC_ or imported by frontend code.
 *
 * Source-of-truth rule:
 *   - lib/products.ts is canonical.
 *   - lib/snacks.ts `snacks` export contributes ids not already in products.ts.
 *   - For a shared id, products.ts field values win; any field absent/null in
 *     products.ts is inherited from snacks.ts. Every difference is logged to
 *     seed-conflicts.log (nothing is silently discarded).
 *   - The other snacks.ts exports (groceries, personalCare, freshDeli,
 *     babyEssentials) are UI-filter duplicates of the same items and are NOT seeded.
 *
 * is_active behaviour (important): the upsert payload intentionally OMITS
 * is_active. New rows take the products table's column DEFAULT (true) on
 * INSERT; on a re-seed the ON CONFLICT DO UPDATE touches only the provided
 * columns, so an admin's is_active=false is preserved and products are never
 * silently reactivated by a seed run.
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { products } from "../lib/products";
import { snacks } from "../lib/snacks";
import type { Product } from "../types/product";

// ---------------------------------------------------------------------------
// .env.local loading (dependency-free; real shell exports always win)
// ---------------------------------------------------------------------------

function loadDotEnvFile(filePath: string): void {
  if (!existsSync(filePath)) return;
  const content = readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line === "" || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    if (key === "") continue;
    let value = line.slice(eq + 1).trim();
    // Strip one pair of matching surrounding quotes, if present.
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }
    // Never overwrite a variable already present in the environment.
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function loadLocalEnv(): void {
  // The script lives in scripts/, so the project root (where .env.local is) is
  // one directory up. Honour the current working directory first, then fall
  // back to the location relative to this file.
  const scriptDir =
    typeof __dirname !== "undefined" ? __dirname : undefined;
  const candidates = [resolve(process.cwd(), ".env.local")];
  if (scriptDir) candidates.push(resolve(scriptDir, "..", ".env.local"));
  for (const c of candidates) {
    if (existsSync(c)) {
      loadDotEnvFile(c);
      return;
    }
  }
}

// ---------------------------------------------------------------------------
// Source-of-truth merge + normalisation
// ---------------------------------------------------------------------------

/** Fields compared when merging two records of the same id (excluding `id`). */
const PRODUCT_FIELDS: Exclude<keyof Product, "id">[] = [
  "name",
  "description",
  "price",
  "badge",
  "category",
  "brand",
  "type",
  "art",
  "subcategory",
  "packType",
  "images",
  "packLabel",
  "tagline",
  "longDescription",
  "details",
  "seo",
];

function same(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/**
 * DB row shape: snake_case columns, JSONB for images/details/seo.
 * NOTE: is_active is deliberately NOT part of the payload (see header comment).
 */
interface DbRow {
  id: string;
  name: string;
  description: string;
  price: number;
  badge: string;
  category: string;
  brand: string;
  type: string;
  art: string;
  subcategory: string | null;
  pack_type: string | null;
  images: Product["images"];
  pack_label: string | null;
  tagline: string | null;
  long_description: string | null;
  details: Product["details"];
  seo: Product["seo"];
}

function toRow(p: Product): DbRow {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: p.price,
    badge: p.badge ?? "",
    category: p.category,
    brand: p.brand,
    type: p.type,
    art: p.art,
    subcategory: p.subcategory ?? null,
    pack_type: p.packType ?? null,
    images: p.images ?? [],
    pack_label: p.packLabel ?? null,
    tagline: p.tagline ?? null,
    long_description: p.longDescription ?? null,
    details: p.details ?? [],
    seo: p.seo ?? {},
  };
}

function buildMergedRows(): {
  rows: DbRow[];
  conflicts: string[];
} {
  const productsById = new Map<string, Product>();
  for (const p of products) productsById.set(p.id, { ...p });

  const snacksById = new Map<string, Product>();
  for (const s of snacks) snacksById.set(s.id, { ...s });

  const merged = new Map<string, Product>();
  const conflicts: string[] = [];

  // Start from products.ts (canonical).
  for (const p of productsById.values()) merged.set(p.id, p);

  // Layer snacks.ts on top.
  for (const [id, snack] of snacksById) {
    const prod = productsById.get(id);

    // Snacks-only id: take as-is.
    if (!prod) {
      merged.set(id, { ...snack });
      continue;
    }

    // Shared id: products.ts base; inherit snacks-only fields; log differences.
    const out: Record<string, unknown> = { ...prod };
    for (const f of PRODUCT_FIELDS) {
      const b = prod[f];
      const o = snack[f];
      if (same(b, o)) continue;
      if (b != null) {
        out[f] = b;
        conflicts.push(
          `[${id}] '${String(f)}' differs -> products.ts wins: ${JSON.stringify(b)}`,
        );
      } else if (o != null) {
        out[f] = o;
        conflicts.push(
          `[${id}] '${String(f)}' inherited from snacks.ts (absent in products.ts): ${JSON.stringify(
            o,
          )}`,
        );
      }
    }
    merged.set(id, out as unknown as Product);
  }

  return { rows: [...merged.values()].map(toRow), conflicts };
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  loadLocalEnv();

  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    console.error(
      "[seed] SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set " +
        "(in .env.local or the environment).",
    );
    process.exit(1);
  }

  const { rows, conflicts } = buildMergedRows();

  const client = createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });

  // Omit is_active on purpose: INSERT uses the column default (true); an
  // ON CONFLICT update never touches is_active, so deactivated products stay
  // deactivated across re-seeds.
  const { error } = await client.from("products").upsert(rows, {
    onConflict: "id",
  });
  if (error) {
    console.error(`[seed] upsert failed: ${error.message}`);
    process.exit(1);
  }

  const { count } = await client
    .from("products")
    .select("id", { count: "exact", head: true });
  console.log(`[seed] upserted ${rows.length} unique product rows.`);
  console.log(`[seed] products table now holds ${count} row(s).`);

  if (conflicts.length > 0) {
    writeFileSync("seed-conflicts.log", conflicts.join("\n") + "\n");
    console.log(
      `[seed] logged ${conflicts.length} field conflict(s) to seed-conflicts.log:`,
    );
    for (const c of conflicts) console.log(`  ${c}`);
  } else {
    console.log("[seed] no duplicate-id conflicts detected.");
  }
}

main().catch((err) => {
  console.error("[seed] error:", err);
  process.exit(1);
});
