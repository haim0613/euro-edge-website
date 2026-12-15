import type { APIRoute } from 'astro';
import { site } from '../data/site';

/** Blocks crawlers until PUBLIC_NOINDEX=false (i.e. after IP filings and launch approval). */
export const GET: APIRoute = () => {
  const noindex = import.meta.env.PUBLIC_NOINDEX !== 'false';
  const body = noindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nHost: ${site.url}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
