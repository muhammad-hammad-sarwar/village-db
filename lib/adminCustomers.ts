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

export function daysBetween(from: string, to: string) {
  return Math.floor((Date.parse(to) - Date.parse(from)) / 86400000);
}

export const isActiveCustomer = (customer: AdminCustomer) => {
  if (!customer.lastOrder) return false;
  const days = daysBetween(customer.lastOrder, new Date().toISOString());
  return days >= 0 && days <= 60;
};

export const isRecentCustomer = (customer: AdminCustomer) => {
  const days = daysBetween(customer.registered, new Date().toISOString());
  return days >= 0 && days <= 30;
};
