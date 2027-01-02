export const BULK_REQUEST_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "confirmed",
  "fulfilled",
  "cancelled",
] as const;
export type BulkRequestStatus = (typeof BULK_REQUEST_STATUSES)[number];

export type BulkDraftItem = {
  id: string;
  name: string;
  category: string;
  quantity: string;
  unit: string;
};

export type BulkDraft = {
  fullName: string;
  phone: string;
  email: string;
  organization: string;
  notes: string;
  items: BulkDraftItem[];
};

export type BulkRequestItem = {
  id: string;
  request_id: string;
  position: number;
  product_name: string;
  category: string;
  quantity: number;
  unit: string;
};

export type BulkRequest = {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  email: string;
  contact_email: string | null;
  organization: string | null;
  notes: string | null;
  status: BulkRequestStatus;
  created_at: string;
  updated_at: string;
};
