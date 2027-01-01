const NANP_E164 = /^\+1\d{10}$/;

function usNationalDigits(input: string) {
  const digits = input.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("1")
    ? digits.slice(1)
    : digits;
}

export function normalizePhone(input: string) {
  const digits = usNationalDigits(input);
  return digits.length === 10 ? `+1${digits}` : "";
}

export const isValidPhone = (normalized: string) =>
  NANP_E164.test(normalized);

export function formatPhoneNumber(input: string) {
  const digits = usNationalDigits(input);
  if (digits.length > 10) return input;
  if (!digits) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}
