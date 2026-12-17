export interface CompanyPhone {
  /** Local format shown to visitors. */
  readonly display: string;
  /** International format for tel: links. */
  readonly tel: string;
  /** WhatsApp chat link. */
  readonly whatsapp: string;
}

export const COMPANY_EMAIL = 'info@niletronix.com';

/** Form submissions are delivered to COMPANY_EMAIL through FormSubmit (no backend needed). */
export const CONTACT_FORM_ENDPOINT = `https://formsubmit.co/ajax/${COMPANY_EMAIL}`;

export const COMPANY_PHONES: readonly CompanyPhone[] = [
  { display: '0127 688 6116', tel: '+201276886116', whatsapp: 'https://wa.me/201276886116' },
  { display: '0102 969 6777', tel: '+201029696777', whatsapp: 'https://wa.me/201029696777' },
  { display: '0106 090 4382', tel: '+201060904382', whatsapp: 'https://wa.me/201060904382' },
];

export const PRIMARY_WHATSAPP = COMPANY_PHONES[0].whatsapp;

export function buildWhatsAppUrl(message?: string): string {
  if (!message?.trim()) {
    return PRIMARY_WHATSAPP;
  }
  return `${PRIMARY_WHATSAPP}?text=${encodeURIComponent(message.trim())}`;
}

export const SOLUTION_SLUG_TO_TOPIC: Readonly<Record<string, string>> = {
  'queue-management': 'queue',
  'parking-management': 'parking',
  'customer-feedback': 'feedback',
  'traffic-management': 'traffic',
  'security-low-current': 'security',
};
