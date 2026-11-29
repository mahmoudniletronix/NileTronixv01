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
