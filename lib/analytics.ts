export type ConversionEvent =
  | 'generate_lead'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'linkedin_click'
  | 'view_item'
  | 'view_item_list'
  | 'search'
  | 'contact_page_view'
  | 'product_enquiry_click'
  | 'rfq_form_start'
  | 'rfq_form_submit'
  | 'ai_chat_open'
  | 'ai_chat_message';

export type AnalyticsParams = Record<string, unknown>;

function cleanParams(params?: AnalyticsParams): Record<string, unknown> {
  if (!params) return {};
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export function trackConversion(
  eventName: ConversionEvent,
  params?: AnalyticsParams
) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname.startsWith('/admin')) return;

  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') {
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
  }

  w.gtag('event', eventName, cleanParams(params));
}
