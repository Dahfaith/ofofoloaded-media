/**
 * Generates a pre-filled WhatsApp message link
 * @param message The pre-filled message text
 * @returns A formatted wa.me link
 */
export function getWhatsAppLink(message: string): string {
  const phoneNumber = "2348137156830"; // Formatted for WhatsApp wa.me
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedText}`;
}

/**
 * Combines CSS class names dynamically
 */
export function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}
