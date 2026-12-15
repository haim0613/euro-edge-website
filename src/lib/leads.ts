import { site } from '../data/site';

export type LeadPayload = Record<string, unknown> & { type: 'quote' | 'download' | 'contact' };

/**
 * Sends a lead to the configured endpoint (Formspree, HubSpot form, Make/Zapier webhook, own API…).
 * Set PUBLIC_LEAD_ENDPOINT in `.env`. Without it, the site falls back to opening the visitor's
 * email client with a pre-filled message to `site.email`, so no lead is ever lost.
 */
export async function submitLead(payload: LeadPayload, mailSubject: string, mailBody: string): Promise<'sent' | 'mailto'> {
  const endpoint = import.meta.env.PUBLIC_LEAD_ENDPOINT as string | undefined;
  const data = { ...payload, page: location.pathname, submittedAt: new Date().toISOString() };
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Lead endpoint responded ${res.status}`);
    return 'sent';
  }
  const href = `mailto:${site.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  window.location.href = href;
  return 'mailto';
}

export const isEmail = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim());
