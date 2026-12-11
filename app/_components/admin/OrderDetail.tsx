"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, Heart, Send, X } from "lucide-react";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import StatusBadge from "@/app/_components/admin/StatusBadge";
import Panel from "@/app/_components/ui/Panel";
import { orderStatuses, type PickupOrderStatus } from "@/lib/adminOrders";
import type {
  AdminOrderDetail,
  OrderLine,
  OrderMessage,
  ReplyState,
} from "@/lib/adminOrderDetails";

type Props = {
  order: AdminOrderDetail;
  staff: { name: string; role: string };
};

const steps = ["New", "Under Review", "Preparing", "Ready for Pickup", "Completed"];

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
  { label: "Pending", text: "Customer has not responded yet", icon: Clock, tone: "text-[#8a6a1c]", iconTone: "bg-mustard/20 text-[#8a6a1c]" },
  { label: "Accepted", text: "Customer approved the replacement", icon: Check, tone: "text-forest-soft", iconTone: "bg-mist text-forest-soft" },
  { label: "Rejected", text: "Customer declined the replacement", icon: X, tone: "text-maroon", iconTone: "bg-maroon/10 text-maroon" },
  { label: "Request for Later", text: "Hold the item for a future order", icon: ArrowRight, tone: "text-muted", iconTone: "bg-line text-muted" },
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
const now = () =>
  new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

function defaultNote(customer: string, line?: OrderLine) {
  if (!line?.replacement) return "";
  const first = customer.split(" ")[0];
  const price =
    line.replacement.price === line.unitPrice
      ? "at the same price"
      : `for ${money(line.replacement.price)}`;
  return `Hi ${first}, the ${line.name} is currently out of stock. We'd like to offer the ${line.replacement.name} as an alternative ${price}. Let us know if this works for you!`;
}

export default function OrderDetail({ order, staff }: Props) {
  const [status, setStatus] = useState<PickupOrderStatus>(order.status);
  const [lines, setLines] = useState<OrderLine[]>(order.lines);
  const [messages, setMessages] = useState<OrderMessage[]>(order.messages);
  const [draft, setDraft] = useState("");
  const flagged = lines.find((l) => l.unavailable);
  const [note, setNote] = useState(() =>
    defaultNote(order.customer, order.lines.find((l) => l.unavailable)),
  );

  const chatRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight });
  }, [messages.length]);

  const staffFirst = staff.name.split(" ")[0];
  const closed = status === "Completed" || status === "Cancelled";
  const current = stepIndex[status];
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const unavailableCount = lines.filter((l) => l.unavailable).length;

  // TODO: every handler below should also write to Supabase
  const say = (from: OrderMessage["from"], text: string) =>
    setMessages((m) => [
      ...m,
      {
        id: crypto.randomUUID(),
        from,
        name: from === "staff" ? staffFirst : order.customer.split(" ")[0],
        text,
        time: now(),
      },
    ]);

  const patchLine = (id: string, patch: Partial<OrderLine>) =>
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  const setResponse = (line: OrderLine, response: ReplyState) => {
    if (line.replacement)
      patchLine(line.id, { replacement: { ...line.replacement, response } });
    else patchLine(line.id, {});
  };

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    say("staff", text);
    setDraft("");
  }

  function sendProposal() {
    if (!flagged || !note.trim()) return;
    setResponse(flagged, "Pending");
    say("staff", note.trim());
  }

  function markUnavailable() {
    if (!flagged) return;
    say("staff", `${flagged.name} is unavailable.`);
  }

  function removeItem() {
    if (!flagged) return;
    setLines((ls) => ls.filter((l) => l.id !== flagged.id));
    say("staff", `We removed ${flagged.name} from your order.`);
  }

  function holdItem() {
    if (!flagged) return;
    setResponse(flagged, "Request for Later");
    say("staff", `We'll hold ${flagged.name} for a future order.`);
  }

  function cancelOrder() {
    if (!window.confirm(`Cancel order #${order.ref}?`)) return;
    setStatus("Cancelled");
    say("staff", "Your order has been cancelled.");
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
              value=""
              disabled={closed}
              onChange={(e) => setStatus(e.target.value as PickupOrderStatus)}
              className="hidden cursor-pointer rounded-control border border-line bg-white px-3 py-2.5 text-[13px] text-forest-deep outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 disabled:opacity-50 sm:block"
            >
              <option value="" disabled>
                Update Status...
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
              disabled={closed}
              className={`${btn} border-maroon bg-maroon font-semibold text-white hover:bg-maroon-deep`}
            >
              <X className="size-4" aria-hidden="true" />
              Cancel Order
            </button>
          </>
        }
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        {/* Summary + progress */}
        <section className="rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-slab text-2xl font-semibold text-forest-deep">
                #{order.ref}
              </h1>
              <p className="mt-1 text-xs text-muted">
                Placed {order.placedAt} · {itemCount} items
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

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          {/* Left column */}
          <div className="space-y-6">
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
                {lines.map((l) => (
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
                            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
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
                          `${l.category} · ${l.size}`
                        )}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[13px] font-semibold text-forest-deep">
                        {money(l.qty * l.unitPrice)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        Qty: {l.qty}
                        {l.qty > 1 && ` · ${money(l.unitPrice)} each`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="Propose a Replacement">
              {flagged ? (
                <>
                  <p className="text-[13px] text-muted">
                    Suggest an alternative for the unavailable {flagged.name}.
                  </p>

                  <div className="mt-4 flex flex-col items-stretch gap-3 rounded-card bg-paper p-4 sm:flex-row sm:items-center">
                    <div className="flex-1 rounded-control border border-line bg-white px-4 py-3">
                      <p className="text-[11px] text-muted">Original</p>
                      <p className="mt-0.5 text-[13px] font-semibold text-forest-deep">
                        {flagged.name}
                      </p>
                    </div>
                    <span className="grid size-8 shrink-0 place-items-center self-center rounded-full bg-forest-deep text-white">
                      <ArrowRight className="size-4 max-sm:rotate-90" aria-hidden="true" />
                    </span>
                    <div className="flex-1 rounded-control border border-line bg-white px-4 py-3">
                      <p className="text-[11px] text-muted">Replacement</p>
                      <p className="mt-0.5 text-[13px] font-semibold text-forest-deep">
                        {flagged.replacement
                          ? `${flagged.replacement.name} · ${money(flagged.replacement.price)}`
                          : "None selected"}
                      </p>
                    </div>
                  </div>

                  <label className="mt-4 block">
                    <span className="text-[13px] font-medium text-ink">Note to Customer</span>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      className="mt-2 w-full resize-y rounded-control border border-line bg-white px-4 py-3 text-[13px] text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                    />
                  </label>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={sendProposal}
                      disabled={closed || !flagged.replacement || !note.trim()}
                      className={btnPrimary}
                    >
                      <Send className="size-4" aria-hidden="true" />
                      Send Replacement Proposal
                    </button>
                    <button type="button" onClick={markUnavailable} disabled={closed} className={btnOutline}>
                      Mark Item Unavailable
                    </button>
                    <button type="button" onClick={removeItem} disabled={closed} className={btnOutline}>
                      Remove from Order
                    </button>
                    <button type="button" onClick={holdItem} disabled={closed} className={btnOutline}>
                      Hold for Later
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-[13px] text-muted">
                  Every item in this order is available. Nothing to replace.
                </p>
              )}
            </Panel>

            <Panel
              title="Customer Response States"
              action={<span className="text-xs text-muted">Reference examples</span>}
            >
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {responseStates.map(({ label, text, icon: Icon, tone, iconTone }) => (
                  <li
                    key={label}
                    className="flex flex-col items-center gap-2 rounded-card border border-line p-4 text-center"
                  >
                    <span className={`grid size-8 place-items-center rounded-full ${iconTone}`}>
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <p className={`text-xs font-semibold ${tone}`}>{label}</p>
                    <p className="text-[11px] leading-snug text-muted">{text}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <Panel
              title="Order Communication"
              flush
              action={
                <span className="rounded-full bg-mustard/20 px-2.5 py-1 text-[11px] font-semibold text-[#8a6a1c]">
                  {messages.length} messages
                </span>
              }
            >
              <ul
                ref={chatRef}
                aria-live="polite"
                className="max-h-96 min-h-40 space-y-3 overflow-y-auto bg-paper p-4"
              >
                {messages.length === 0 && (
                  <li className="py-6 text-center text-xs text-muted">
                    No messages yet. Send the customer an update below.
                  </li>
                )}
                {messages.map((m) => {
                  const mine = m.from === "customer";
                  return (
                    <li
                      key={m.id}
                      className={`max-w-[85%] rounded-card px-4 py-3 ${
                        mine
                          ? "ml-auto bg-forest-deep text-white"
                          : "border border-line bg-white text-ink"
                      }`}
                    >
                      <p className={`text-[10px] font-semibold uppercase tracking-wide ${mine ? "text-white/60" : "text-muted"}`}>
                        {m.from} · {m.name}
                      </p>
                      <p className="mt-1 text-[13px] leading-snug">{m.text}</p>
                      <p className={`mt-1.5 text-[10px] ${mine ? "text-white/60" : "text-muted"}`}>
                        {m.time}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-line p-3">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  disabled={status === "Cancelled"}
                  aria-label={`Send an update to ${order.customer.split(" ")[0]}`}
                  placeholder={`Send an update to ${order.customer.split(" ")[0]}...`}
                  className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2.5 text-[13px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10 disabled:opacity-50"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!draft.trim() || status === "Cancelled"}
                  className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-forest-deep text-white transition hover:bg-forest disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="size-4" aria-hidden="true" />
                </button>
              </form>
            </Panel>

            <Panel title="Staff Actions">
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={closed}
                  onClick={() => setStatus("Preparing")}
                  className={`${current < 2 ? btnPrimary : btnOutline} w-full justify-start`}
                >
                  <Clock className="size-4" aria-hidden="true" />
                  Mark as Preparing
                </button>
                <button
                  type="button"
                  disabled={closed}
                  onClick={() => setStatus("Ready for Pickup")}
                  className={`${current >= 2 ? btnPrimary : btnOutline} w-full justify-start`}
                >
                  <Check className="size-4" aria-hidden="true" />
                  Mark Ready for Pickup
                </button>
                <button
                  type="button"
                  disabled={closed || !flagged}
                  onClick={holdItem}
                  className={`${btnOutline} w-full justify-start`}
                >
                  <Heart className="size-4" aria-hidden="true" />
                  Hold Request for Later
                </button>
                <button
                  type="button"
                  disabled={closed}
                  onClick={cancelOrder}
                  className={`${btnDanger} w-full justify-start`}
                >
                  <X className="size-4" aria-hidden="true" />
                  Cancel Order
                </button>
              </div>
            </Panel>
          </div>
        </div>
      </main>
    </>
  );
}