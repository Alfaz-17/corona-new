export type ConversionEvent =
  | 'generate_lead'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click';

export function trackConversion(
  eventName: ConversionEvent,
  params?: Record<string, string | number>
) {
  if (typeof window === 'undefined') return;
  const gtag = (window as any).gtag;
  if (typeof gtag === 'function') {
    gtag('event', eventName, params || {});
  }
}
