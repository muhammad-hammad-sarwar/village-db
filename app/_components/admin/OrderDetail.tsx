"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock, Send, X } from "lucide-react";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import StatusBadge from "@/app/_components/admin/StatusBadge";
import Panel from "@/app/_components/ui/Panel";
import {
  orderStatuses,
  uiToDbStatus,
  type PickupOrderStatus,
} from "@/lib/adminOrders";
import {
  type AdminOrderDetail,
  type OrderLine,
  type ReplacementOption,
  type ReplyState,
} from "@/lib/adminOrderDetails";
import { createClient } from "@/lib/supabase/client";

type Props = {
  order: AdminOrderDetail;
  replacements: ReplacementOption[];
  staff: { name: string; role: string };
};

const steps = [
  "New",
  "Under Review",
  "Preparing",
  "Ready for Pickup",
  "Completed",
];

/** Where each status sits on the progress bar (-1 = off the bar) */
const stepIndex: Record<PickupOrderStatus, number> = {
  New: 0,
  "Under Review": 1,
  "Awaiting Response": 1,
  Preparing: 2,
  "Ready for Pickup": 3,
  Completed: 4,
  Cancelled: -1,
};

const responseStates: {
  label: ReplyState;
  text: string;
  icon: typeof Clock;
  tone: string;
  iconTone: string;
}[] = [
  {
    label: "Pending",
    text: "Customer has not responded yet",
    icon: Clock,
    tone: "text-[#8a6a1c]",
    iconTone: "bg-mustard/20 text-[#8a6a1c]",
  },
  {
    label: "Accepted",
    text: "Customer approved the replacement",
    icon: Check,
    tone: "text-forest-soft",
    iconTone: "bg-mist text-forest-soft",
  },
  {
    label: "Rejected",
    text: "Customer declined the replacement",
    icon: X,
    tone: "text-maroon",
    iconTone: "bg-maroon/10 text-maroon",
  },
  {
    label: "Request for Later",
    text: "Hold the item for a future order",
    icon: ArrowRight,
    tone: "text-muted",
    iconTone: "bg-line text-muted",
  },
];

const thumbTone: Record<string, string> = {
  Chocolates: "bg-cocoa",
  Snacks: "bg-mustard",
  Groceries: "bg-tan",
  Drinks: "bg-maroon/60",
};

const btn =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-control border px-4 py-2.5 text-[13px] font-medium transition focus-visible:ring-2 focus-visible:ring-forest/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50";
const btnOutline = `${btn} border-line bg-white text-forest-deep hover:bg-paper`;
const btnPrimary = `${btn} border-forest-deep bg-forest-deep font-semibold text-white hover:bg-forest`;
const btnDanger = `${btn} border-maroon/40 bg-white text-maroon hover:bg-maroon/5`;

const money = (n: number) => `$${n.toFixed(2)}`;
const placedFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export default function OrderDetail({ order, replacements, staff }: Props) {
  const router = useRouter();
  const supabase = useMemo(createClient, []);

  const [busy, setBusy] = useState(false);
  const [rpcError, setRpcError] = useState("");

  // Per-row search text (line id -> query), so each item's picker is independent.
  const [queries, setQueries] = useState<Record<string, string>>({});

  // Chosen replacement per unavailable line (line id -> product id).
  const [picks, setPicks] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      order.lines.map((l) => [l.id, l.replacement?.id ?? ""]),
    ),
  );

  // When the order is refetched, prefill lines that carry a proposal the
  // staff didn't pick here (new lines, re-proposals, customer replies).
  useEffect(() => {
    setPicks((prev) => {
      const missing = order.lines.filter(
        (l) => !(l.id in prev) && (l.replacement?.id ?? ""),
      );
      if (missing.length === 0) return prev;
      const next = { ...prev };
      for (const l of missing) next[l.id] = l.replacement!.id!;
      return next;
    });
  }, [order]);

  const status = order.status;
  const closed = status === "Completed" || status === "Cancelled";
  const current = stepIndex[status];
  const itemCount = order.lines.reduce((sum, l) => sum + l.qty, 0);
  const unavailableLines = order.lines.filter((l) => l.unavailable);
  const unavailableCount = unavailableLines.length;

  async function act(
    call: () => PromiseLike<{
      data: unknown;
      error: { message?: string | null } | null;
    }>,
  ) {
    if (busy) return;
    setBusy(true);
    setRpcError("");
    const { error } = await call();
    setBusy(false);
    if (error) {
      setRpcError(error.message || "Something went wrong. Please try again.");
      return;
    }
    // Refetch the order server-side so every panel reflects the new truth.
    await router.refresh();
  }

  function setStatus(next: PickupOrderStatus) {
    void act(() =>
      supabase.rpc("admin_set_order_status", {
        p_order_number: order.ref,
        p_status: uiToDbStatus[next],
      }),
    );
  }

  function cancelOrder() {
    if (!window.confirm(`Cancel order #${order.ref}?`)) return;
    setStatus("Cancelled");
  }

  function markUnavailable(lineId: string) {
    void act(() =>
      supabase.rpc("admin_mark_item_unavailable", {
        p_order_number: order.ref,
        p_order_item: lineId,
      }),
    );
  }

  function removeItem(lineId: string) {
    void act(() =>
      supabase.rpc("admin_remove_order_item", {
        p_order_number: order.ref,
        p_order_item: lineId,
      }),
    );
  }

  function holdItem(lineId: string) {
    void act(() =>
      supabase.rpc("respond_order_substitution", {
        p_order_number: order.ref,
        p_order_item: lineId,
        p_response: "deferred",
      }),
    );
  }

  /**
   * Same-category, active products for a line, filtered by that row's own
   * search text — each row's picker is independent of the others.
   */
  function candidatesFor(line: OrderLine): ReplacementOption[] {
    const q = (queries[line.id] ?? "").trim().toLowerCase();
    return replacements.filter(
      (r) =>
        r.category === line.category &&
        r.id !== line.productId &&
        (q === "" || r.name.toLowerCase().includes(q)),
    );
  }

  /** Picked lines, skipping any where the pick is the same proposal already pending. */
  const outgoing = unavailableLines.filter((l) => {
    const pick = picks[l.id];
    if (!pick) return false;
    return !(
      l.replacement?.id === pick && l.replacement.response === "Pending"
    );
  });

  /** One proposal per picked line, sent sequentially; stop at the first failure. */
  async function sendProposals() {
    if (busy || closed || outgoing.length === 0) return;
    setBusy(true);
    setRpcError("");
    for (const line of outgoing) {
      const { error } = await supabase.rpc("admin_propose_substitution", {
        p_order_number: order.ref,
        p_order_item: line.id,
        p_replacement_product_id: picks[line.id],
      });
      if (error) {
        setBusy(false);
        setRpcError(error.message || "Something went wrong. Please try again.");
        return;
      }
    }
    // Refetch so every panel reflects the new truth.
    await router.refresh();
    setBusy(false);
  }

  return (
    <>
      <AdminTopbar
        title={`Order #${order.ref}`}
        crumbs={["Dashboard", "Pickup Orders", `#${order.ref}`]}
        user={staff}
        actions={
          <>
            <select
              aria-label="Update status"
              value={status}
              disabled={closed || busy}
              onChange={(e) => setStatus(e.target.value as PickupOrderStatus)}
              className="hidden cursor-pointer rounded-control border border-line bg-white px-3 py-2.5 text-[13px] text-forest-deep outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 disabled:opacity-50 sm:block"
            >
              <option value={status} disabled>
                Status: {status}
              </option>
              {orderStatuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={cancelOrder}
              disabled={closed || busy}
              className={`${btn} border-maroon bg-maroon font-semibold text-white hover:bg-maroon-deep`}
            >
              <X className="size-4" aria-hidden="true" />
              Cancel Order
            </button>
          </>
        }
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        {rpcError && (
          <p
            role="alert"
            className="rounded-card border border-maroon/30 bg-maroon/5 px-4 py-3 text-[13px] font-medium text-maroon"
          >
            {rpcError}
          </p>
        )}

        {/* Summary + progress */}
        <section className="rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-slab text-2xl font-semibold text-forest-deep">
                #{order.ref}
              </h1>
              <p className="mt-1 text-xs text-muted">
                Placed {placedFmt.format(new Date(order.placedAt))} ·{" "}
                {itemCount} items
              </p>
            </div>
            <StatusBadge status={status} />
          </div>

          <dl className="mt-5 grid gap-4 border-t border-line pt-4 text-[13px] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Customer", order.customer],
              ["Phone", order.phone],
              ["Email", order.email],
              ["Pickup", order.pickup],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] font-medium text-muted">{label}</dt>
                <dd className="mt-1 font-medium text-forest-deep">{value}</dd>
              </div>
            ))}
          </dl>

          <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {steps.map((label, i) => {
              const tone =
                i === current
                  ? "bg-forest-deep text-white"
                  : i < current
                    ? "bg-cream text-forest-soft"
                    : "border border-line bg-paper text-muted";
              return (
                <li
                  key={label}
                  aria-current={i === current ? "step" : undefined}
                  className={`rounded-control px-3 py-2.5 text-center text-xs font-medium ${tone}`}
                >
                  {label}
                </li>
              );
            })}
          </ol>
        </section>

        <div className="space-y-6">
          <Panel title="Staff Actions">
            <div className="space-y-3">
              <button
                type="button"
                disabled={closed || busy}
                onClick={() => setStatus("Preparing")}
                className={`${current < 2 ? btnPrimary : btnOutline} w-full justify-start`}
              >
                <Clock className="size-4" aria-hidden="true" />
                Mark as Preparing
              </button>
              <button
                type="button"
                disabled={closed || busy}
                onClick={() => setStatus("Ready for Pickup")}
                className={`${current >= 2 ? btnPrimary : btnOutline} w-full justify-start`}
              >
                <Check className="size-4" aria-hidden="true" />
                Mark Ready for Pickup
              </button>
              <button
                type="button"
                disabled={closed || busy}
                onClick={cancelOrder}
                className={`${btnDanger} w-full justify-start`}
              >
                <X className="size-4" aria-hidden="true" />
                Cancel Order
              </button>
            </div>
          </Panel>

          <Panel
            title="Ordered Products"
            flush
            action={
              <span className="text-xs text-muted">
                {itemCount} items · {unavailableCount} unavailable
              </span>
            }
          >
            <ul className="divide-y divide-line">
              {order.lines.map((l) => (
                <li
                  key={l.id}
                  className={`flex items-center gap-4 px-5 py-4 ${
                    l.unavailable ? "bg-maroon/5" : ""
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-control bg-cream">
                    <span
                      aria-hidden="true"
                      className={`size-3.5 rounded-sm ${thumbTone[l.category] ?? "bg-forest-soft"}`}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-forest-deep">
                      <span className={l.unavailable ? "text-maroon" : ""}>
                        {l.name}
                      </span>
                      {l.unavailable && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon/10 px-2 py-0.5 text-[10px] font-semibold text-maroon">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-current"
                          />
                          Currently Unavailable
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {l.unavailable ? (
                        l.replacement ? (
                          <>
                            Replacement proposed:{" "}
                            <strong className="font-semibold text-forest-deep">
                              {l.replacement.name}
                            </strong>{" "}
                            · Response: {l.replacement.response}
                          </>
                        ) : (
                          "No replacement proposed"
                        )
                      ) : (
                        [l.category, l.size].filter(Boolean).join(" · ")
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {!l.unavailable && !closed && (
                      <button
                        type="button"
                        onClick={() => markUnavailable(l.id)}
                        disabled={busy}
                        className="cursor-pointer rounded-control border border-line bg-white px-2.5 py-1.5 text-[11px] font-medium text-maroon transition hover:bg-maroon/5 disabled:opacity-50"
                      >
                        Mark unavailable
                      </button>
                    )}
                    <div className="text-right">
                      <p className="text-[13px] font-semibold text-forest-deep">
                        {money(l.qty * l.unitPrice)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        Qty: {l.qty}
                        {l.qty > 1 && ` · ${money(l.unitPrice)} each`}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Propose a Replacement">
            {unavailableLines.length ? (
              <>
                <p className="text-[13px] text-muted">
                  {unavailableLines.length} unavailable{" "}
                  {unavailableLines.length === 1 ? "item" : "items"} — pick a
                  replacement for each, then send them all at once.
                </p>

                <div className="mt-4 space-y-3">
                  {unavailableLines.map((line) => {
                    const options = candidatesFor(line);
                    const rowQuery = (queries[line.id] ?? "").trim();
                    const selectedId = picks[line.id] ?? "";
                    // Keep a picked option visible even if this row's search
                    // filters it out — otherwise it looks like it was lost.
                    const pinned =
                      selectedId !== "" &&
                      !options.some((r) => r.id === selectedId)
                        ? replacements.find((r) => r.id === selectedId)
                        : undefined;
                    return (
                      <div
                        key={line.id}
                        className="rounded-card border border-line bg-paper p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-[13px] font-semibold text-maroon">
                            {line.name}
                          </p>
                          <span className="text-[11px] text-muted">
                            {[line.category, line.size]
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        </div>
                        {line.replacement && (
                          <p className="mt-1 text-[11px] text-muted">
                            Proposed:{" "}
                            <strong className="font-semibold text-forest-deep">
                              {line.replacement.name}
                            </strong>{" "}
                            · Response: {line.replacement.response}
                          </p>
                        )}

                        <label className="mt-3 block">
                          <span className="text-[11px] text-muted">
                            Search replacements in the {line.category} category
                          </span>
                          <input
                            type="search"
                            value={queries[line.id] ?? ""}
                            onChange={(e) =>
                              setQueries((qs) => ({
                                ...qs,
                                [line.id]: e.target.value,
                              }))
                            }
                            placeholder={`Search ${line.category} products…`}
                            className="mt-1 w-full rounded-control border border-line bg-white px-3 py-2 text-[13px] text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                          />
                        </label>

                        <label className="mt-3 block">
                          <span className="text-[11px] text-muted">
                            Replacement
                          </span>
                          <select
                            aria-label={`Replacement for ${line.name}`}
                            value={picks[line.id] ?? ""}
                            onChange={(e) =>
                              setPicks((p) => ({
                                ...p,
                                [line.id]: e.target.value,
                              }))
                            }
                            disabled={busy || closed}
                            className="mt-1 w-full cursor-pointer rounded-control border border-line bg-white px-2 py-1.5 text-[13px] font-semibold text-forest-deep outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 disabled:opacity-50"
                          >
                            <option value="">None selected</option>
                            {pinned && (
                              <option value={pinned.id}>
                                {pinned.name} · {money(pinned.price)}
                              </option>
                            )}
                            {options.map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.name} · {money(r.price)}
                              </option>
                            ))}
                          </select>
                          {options.length === 0 && (
                            <p className="mt-1 text-[11px] text-muted">
                              No replacement options in the {line.category}{" "}
                              category
                              {rowQuery ? ` matching “${rowQuery}”` : ""}.
                            </p>
                          )}
                        </label>

                        <div className="mt-3 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => removeItem(line.id)}
                            disabled={closed || busy}
                            className={btnOutline}
                          >
                            Remove from Order
                          </button>
                          {line.replacement &&
                            line.replacement.response === "Pending" && (
                              <button
                                type="button"
                                onClick={() => holdItem(line.id)}
                                disabled={closed || busy}
                                className={btnOutline}
                              >
                                Hold for Later
                              </button>
                            )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={sendProposals}
                    disabled={closed || busy || outgoing.length === 0}
                    className={btnPrimary}
                  >
                    <Send className="size-4" aria-hidden="true" />
                    {outgoing.length === 1
                      ? "Send Replacement Proposal"
                      : `Send ${outgoing.length} Replacement Proposals`}
                  </button>
                </div>
              </>
            ) : (
              <div>
                <p className="text-[13px] text-muted">
                  Every item in this order is available. Nothing to replace.
                </p>
                <p className="mt-2 text-[13px] text-muted">
                  {order.lines.length > 0
                    ? "Use “Mark unavailable” on a line to start a replacement."
                    : "This order has no items."}
                </p>
              </div>
            )}
          </Panel>

          <Panel
            title="Customer Response States"
            action={
              <span className="text-xs text-muted">Reference examples</span>
            }
          >
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {responseStates.map(
                ({ label, text, icon: Icon, tone, iconTone }) => (
                  <li
                    key={label}
                    className="flex flex-col items-center gap-2 rounded-card border border-line p-4 text-center"
                  >
                    <span
                      className={`grid size-8 place-items-center rounded-full ${iconTone}`}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <p className={`text-xs font-semibold ${tone}`}>{label}</p>
                    <p className="text-[11px] leading-snug text-muted">
                      {text}
                    </p>
                  </li>
                ),
              )}
            </ul>
          </Panel>
        </div>
      </main>
    </>
  );
}
