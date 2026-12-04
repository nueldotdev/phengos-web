/**
 * Builds a wa.me deep link using `NEXT_PUBLIC_WHATSAPP_NUMBER`.
 * Strips any accidental `+`, spaces, or punctuation so the number is digits-only
 * in international format.
 */
export function buildWhatsAppUrl(message: string): string {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digitsOnly = rawNumber.replace(/[^\d]/g, "");
  const encodedText = encodeURIComponent(message);

  if (!digitsOnly) {
    return `https://wa.me/?text=${encodedText}`;
  }

  return `https://wa.me/${digitsOnly}?text=${encodedText}`;
}

