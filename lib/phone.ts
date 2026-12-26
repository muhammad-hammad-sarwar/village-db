const COUNTRY_CODE = "+92";
const E164 = /^\+[1-9]\d{9,14}$/;

export function normalizePhone(input: string) {
  const cleaned = input.replace(/[^\d+]/g, "");
  if (cleaned.startsWith("+")) return `+${cleaned.slice(1).replace(/\D/g, "")}`;
  const digits = cleaned.replace(/\D/g, "");
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("0")) return `${COUNTRY_CODE}${digits.slice(1)}`;
  if (digits.startsWith(COUNTRY_CODE.slice(1)) && digits.length > 10) return `+${digits}`;
  return `${COUNTRY_CODE}${digits}`;
}

export const isValidPhone = (normalized: string) => E164.test(normalized);