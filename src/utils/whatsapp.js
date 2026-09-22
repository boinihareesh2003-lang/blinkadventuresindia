const WHATSAPP_NUMBER = '+91 85220 55081';

export const createWhatsAppUrl = (message) => {
  const phoneNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const openWhatsApp = (message) => {
  const url = createWhatsAppUrl(message);
  const popup = window.open(url, '_blank', 'noopener,noreferrer');

  return { url, opened: Boolean(popup) };
};