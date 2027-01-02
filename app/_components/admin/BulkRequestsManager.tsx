"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { formatPhoneNumber } from "@/lib/phone";
import Pagination from "@/app/_components/admin/Pagination";
import {
  BULK_REQUEST_STATUSES,
  type BulkRequest,
  type BulkRequestItem,
  type BulkRequestStatus,
} from "@/types/bulkRequests";

type Note = { notes: string | null };
type Row = BulkRequest & {
  bulk_request_items: BulkRequestItem[];
  bulk_request_staff_notes: Note | Note[] | null;
};

const PAGE_SIZE = 10;
const noteOf = (row: Row) => [row.bulk_request_staff_notes].flat()[0]?.notes ?? "";

export default function BulkRequestsManager() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let cancelled = false;
    createClient()
      .from("bulk_requests")
      .select("*, bulk_request_items(*), bulk_request_staff_notes(notes)", { count: "exact" })
      .order("created_at", { ascending: false })
      .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1)
      .then(({ data, error, count }) => {
        if (cancelled) return;
        setError(error?.message ?? "");
        if (!error) {
          setRows((data ?? []) as Row[]);
          setTotal(count ?? 0);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [page, refresh]);

  async function setStatus(id: string, status: BulkRequestStatus) {
    const { error } = await createClient().from("bulk_requests").update({ status }).eq("id", id);
    if (error) toast.error(`Update failed: ${error.message}`);
    else toast.success("Status updated");
    setRefresh((k) => k + 1);
  }

  async function saveNote(id: string, notes: string) {
    const { error } = await createClient()
      .from("bulk_request_staff_notes")
      .upsert({ request_id: id, notes: notes.trim() || null });
    if (error) toast.error(`Update failed: ${error.message}`);
    else toast.success("Staff notes saved");
    setRefresh((k) => k + 1);
  }

  if (error) return <p className="text-sm text-maroon">Couldn&apos;t load bulk orders: {error}</p>;
  if (!rows) return <p className="text-sm text-muted">Loading bulk orders…</p>;
  if (total === 0) return <p className="text-sm text-muted">No bulk orders yet.</p>;

  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <details key={row.id} className="rounded-card border border-line bg-white p-5 shadow-card">
          <summary className="cursor-pointer text-sm font-semibold text-forest-deep">
            {row.full_name} · {row.bulk_request_items.length} product(s) ·{" "}
            {new Date(row.created_at).toLocaleDateString("en-US")} · {row.status}
          </summary>
          <div className="mt-4 space-y-4 text-[13px] text-ink">
            <p>
              {formatPhoneNumber(row.phone)} · Account: {row.email}
              {row.contact_email && ` · Contact: ${row.contact_email}`}
              {row.organization && ` · ${row.organization}`}
            </p>
            <ul className="list-disc pl-5">
              {[...row.bulk_request_items]
                .sort((a, b) => a.position - b.position)
                .map((item) => (
                  <li key={item.id}>
                    {item.quantity} {item.unit}: {item.product_name} ({item.category})
                  </li>
                ))}
            </ul>
            {row.notes && <p className="whitespace-pre-wrap text-muted">{row.notes}</p>}
            <label className="block">
              Status{" "}
              <select
                value={row.status}
                onChange={(e) => setStatus(row.id, e.target.value as BulkRequestStatus)}
                className="rounded-control border border-line bg-white px-3 py-2"
              >
                {BULK_REQUEST_STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveNote(row.id, String(new FormData(e.currentTarget).get("notes")));
              }}
            >
              <textarea name="notes" aria-label="Staff notes" rows={3} maxLength={2000} defaultValue={noteOf(row)} placeholder="Staff notes" className="form-input" />
              <button className="mt-2 cursor-pointer rounded-control border border-line px-4 py-2 text-xs font-semibold text-forest-deep">
                Save Notes
              </button>
            </form>
          </div>
        </details>
      ))}
      <Pagination page={page} totalPages={Math.max(1, Math.ceil(total / PAGE_SIZE))} onChange={setPage} />
    </div>
  );
}
