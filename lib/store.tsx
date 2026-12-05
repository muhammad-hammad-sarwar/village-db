// app/_lib/store.ts
// One place for store details. Replace the placeholders when the client
// sends the real info — Contact page, Footer and Visit sections update together.
export const store = {
  name: "Village DB Food Mart",
  phone: "[STORE PHONE NUMBER]",
  email: "[STORE EMAIL ADDRESS]",
  street: "[STORE STREET ADDRESS]",
  cityStateZip: "[CITY, STATE, ZIP CODE]",
  hours: "[STORE HOURS PLACEHOLDER]",
} as const;

export const isPlaceholder = (value: string) => value.startsWith("[");

export const telHref = isPlaceholder(store.phone)
  ? null
  : `tel:${store.phone.replace(/[^\d+]/g, "")}`;

export const mailHref = isPlaceholder(store.email)
  ? null
  : `mailto:${store.email}`;

export const directionsHref =
  isPlaceholder(store.street) || isPlaceholder(store.cityStateZip)
    ? null
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${store.street}, ${store.cityStateZip}`,
      )}`;
