/**
 * Sends a custom event tracking payload to Google Analytics if available.
 * @param {string} action - The event action name (e.g. 'whatsapp_click')
 * @param {string} category - The event category (e.g. 'Engagement')
 * @param {string} label - Optional event label (e.g. Trip Title)
 * @param {number} value - Optional numeric value
 */
export const trackEvent = (action, category, label, value) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  } else {
    // Silent fallthrough in dev
    console.debug('[GA Offline]:', { action, category, label, value });
  }
};
