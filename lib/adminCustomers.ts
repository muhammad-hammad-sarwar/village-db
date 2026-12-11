export type ActivityType = "order" | "request" | "message" | "completed";

export type CustomerActivity = {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  ago: string;
};

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  registered: string;
  orders: number;
  requests: number;
  wishlist: number;
  lastOrder: string;
  activity: CustomerActivity[];
};

export const statsReferenceDate = "2026-12-05";

export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}

export const isActiveCustomer = (c: AdminCustomer) =>
  c.lastOrder !== "" && daysBetween(c.lastOrder, statsReferenceDate) <= 60;

export const isRecentCustomer = (c: AdminCustomer) =>
  daysBetween(c.registered, statsReferenceDate) <= 30;

export const adminCustomers: AdminCustomer[] = [
  {
    id: "c-01",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    phone: "(555) 123-4567",
    registered: "2026-10-12",
    orders: 12,
    requests: 4,
    wishlist: 8,
    lastOrder: "2026-12-05",
    activity: [
      { id: "a1", type: "order", title: "Order #VDB-2026-00142", detail: "Placed · 7 items · $26.26", ago: "2h ago" },
      { id: "a2", type: "request", title: "Requested: Strawberry Candy", detail: "Imported Japanese-style gummies", ago: "3d ago" },
      { id: "a3", type: "message", title: "Message received", detail: "Responded to replacement proposal", ago: "5d ago" },
      { id: "a4", type: "completed", title: "Order #VDB-2026-00124", detail: "Completed · Picked up", ago: "1w ago" },
    ],
  },
  {
    id: "c-02",
    name: "James Wilson",
    email: "j.wilson@mail.com",
    phone: "(555) 234-5678",
    registered: "2026-11-03",
    orders: 1,
    requests: 0,
    wishlist: 2,
    lastOrder: "2026-12-05",
    activity: [
      { id: "a1", type: "order", title: "Order #VDB-2026-00140", detail: "Placed · 5 items · $19.40", ago: "1d ago" },
    ],
  },
  {
    id: "c-03",
    name: "Priya Patel",
    email: "priya.p@mail.com",
    phone: "(555) 345-6789",
    registered: "2026-09-28",
    orders: 8,
    requests: 2,
    wishlist: 5,
    lastOrder: "2026-11-28",
    activity: [
      { id: "a1", type: "completed", title: "Order #VDB-2026-00124", detail: "Ready for pickup", ago: "1w ago" },
      { id: "a2", type: "request", title: "Requested: Frozen Paratha", detail: "Plain, 5 count", ago: "2mo ago" },
    ],
  },
  {
    id: "c-04",
    name: "Michael Chen",
    email: "m.chen@mail.com",
    phone: "(555) 456-7890",
    registered: "2026-08-15",
    orders: 15,
    requests: 3,
    wishlist: 6,
    lastOrder: "2026-11-20",
    activity: [
      { id: "a1", type: "completed", title: "Order #VDB-2026-00112", detail: "Completed · Picked up", ago: "2w ago" },
      { id: "a2", type: "request", title: "Requested: Korean Seaweed Snacks", detail: "Roasted, lightly salted", ago: "5w ago" },
    ],
  },
  {
    id: "c-05",
    name: "David Kim",
    email: "d.kim@mail.com",
    phone: "(555) 567-8901",
    registered: "2026-10-22",
    orders: 6,
    requests: 1,
    wishlist: 3,
    lastOrder: "2026-11-12",
    activity: [
      { id: "a1", type: "completed", title: "Order #VDB-2026-00098", detail: "Completed · Picked up", ago: "3w ago" },
      { id: "a2", type: "request", title: "Requested: Gluten-Free Crackers", detail: "Seed-based preferred", ago: "3w ago" },
    ],
  },
  {
    id: "c-06",
    name: "Emma Rodriguez",
    email: "emma.r@mail.com",
    phone: "(555) 678-9012",
    registered: "2026-11-18",
    orders: 3,
    requests: 0,
    wishlist: 1,
    lastOrder: "2026-11-02",
    activity: [
      { id: "a1", type: "order", title: "Order #VDB-2026-00087", detail: "Cancelled · 2 items", ago: "1mo ago" },
    ],
  },
  { id: "c-07", name: "Olivia Brown", email: "olivia.b@mail.com", phone: "(555) 111-0007", registered: "2026-11-24", orders: 2, requests: 1, wishlist: 4, lastOrder: "2026-10-30", activity: [] },
  { id: "c-08", name: "Liam Nguyen", email: "liam.n@mail.com", phone: "(555) 111-0008", registered: "2026-07-19", orders: 9, requests: 1, wishlist: 2, lastOrder: "2026-10-29", activity: [] },
  { id: "c-09", name: "Ava Martinez", email: "ava.m@mail.com", phone: "(555) 111-0009", registered: "2026-06-30", orders: 11, requests: 2, wishlist: 7, lastOrder: "2026-10-28", activity: [] },
  { id: "c-10", name: "Noah Davis", email: "noah.d@mail.com", phone: "(555) 111-0010", registered: "2026-12-01", orders: 1, requests: 1, wishlist: 0, lastOrder: "2026-12-02", activity: [] },
  { id: "c-11", name: "Isabella Lee", email: "isabella.l@mail.com", phone: "(555) 111-0011", registered: "2026-05-14", orders: 14, requests: 1, wishlist: 9, lastOrder: "2026-10-26", activity: [] },
  { id: "c-12", name: "Ethan Walker", email: "ethan.w@mail.com", phone: "(555) 111-0012", registered: "2026-04-02", orders: 5, requests: 1, wishlist: 1, lastOrder: "2026-08-10", activity: [] },
  { id: "c-13", name: "Mia Hall", email: "mia.h@mail.com", phone: "(555) 111-0013", registered: "2026-11-29", orders: 0, requests: 1, wishlist: 3, lastOrder: "", activity: [] },
  { id: "c-14", name: "Lucas Young", email: "lucas.y@mail.com", phone: "(555) 111-0014", registered: "2026-09-09", orders: 7, requests: 1, wishlist: 2, lastOrder: "2026-10-23", activity: [] },
  { id: "c-15", name: "Sophia King", email: "sophia.k@mail.com", phone: "(555) 111-0015", registered: "2026-03-21", orders: 10, requests: 1, wishlist: 5, lastOrder: "2026-10-22", activity: [] },
  { id: "c-16", name: "Mason Wright", email: "mason.w@mail.com", phone: "(555) 111-0016", registered: "2026-02-11", orders: 4, requests: 1, wishlist: 0, lastOrder: "2026-07-21", activity: [] },
  { id: "c-17", name: "Amelia Scott", email: "amelia.s@mail.com", phone: "(555) 111-0017", registered: "2026-12-03", orders: 0, requests: 1, wishlist: 1, lastOrder: "", activity: [] },
  { id: "c-18", name: "Logan Green", email: "logan.g@mail.com", phone: "(555) 111-0018", registered: "2026-08-27", orders: 6, requests: 1, wishlist: 4, lastOrder: "2026-10-19", activity: [] },
  { id: "c-19", name: "Harper Adams", email: "harper.a@mail.com", phone: "(555) 111-0019", registered: "2026-01-17", orders: 13, requests: 1, wishlist: 6, lastOrder: "2026-10-18", activity: [] },
  { id: "c-20", name: "Jacob Baker", email: "jacob.b@mail.com", phone: "(555) 111-0020", registered: "2026-11-11", orders: 3, requests: 1, wishlist: 2, lastOrder: "2026-10-16", activity: [] },
  { id: "c-21", name: "Evelyn Clark", email: "evelyn.c@mail.com", phone: "(555) 111-0021", registered: "2026-10-05", orders: 5, requests: 1, wishlist: 3, lastOrder: "2026-10-14", activity: [] },
  { id: "c-22", name: "Henry Lewis", email: "henry.l@mail.com", phone: "(555) 111-0022", registered: "2026-06-08", orders: 2, requests: 1, wishlist: 0, lastOrder: "2026-06-30", activity: [] },
  { id: "c-23", name: "Ella Turner", email: "ella.t@mail.com", phone: "(555) 111-0023", registered: "2026-09-15", orders: 8, requests: 0, wishlist: 2, lastOrder: "2026-10-10", activity: [] },
  { id: "c-24", name: "Jack Hill", email: "jack.h@mail.com", phone: "(555) 111-0024", registered: "2026-07-04", orders: 1, requests: 0, wishlist: 1, lastOrder: "2026-07-20", activity: [] },
];