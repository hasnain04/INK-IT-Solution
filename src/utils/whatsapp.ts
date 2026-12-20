import { company } from '../data/company';

/**
 * Builds a WhatsApp click-to-chat link. Until a business number is configured
 * the link opens WhatsApp with the message prefilled so the visitor can choose
 * where to send it.
 */
export function whatsappLink(message = 'Hi INK IT Solution, I would like to discuss a project.'): string {
  const text = encodeURIComponent(message);
  const number = company.whatsappNumber.replace(/\D/g, '');
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}