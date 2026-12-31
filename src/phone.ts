export function phoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

/** tel: href for a US number. */
export function phoneTelHref(phone: string): string {
  const digits = phoneDigits(phone);
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return digits ? `tel:+${digits}` : "tel:";
}

/** E.164-style number for schema.org, or empty if the phone is not usable. */
export function phoneE164(phone: string): string {
  const href = phoneTelHref(phone);
  return href.startsWith("tel:") ? href.slice(4) : "";
}
