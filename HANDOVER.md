# Euro EDGE Website — Developer Handover

**Build:** 41 static pages (10 pages × English, Polish, German, Ukrainian + 404), built with no errors; `astro check` reports 0 errors.

## Files (Google Drive)
- **euro-edge-site.zip**: the ready-to-host build (the contents of `dist/`). Upload it as is to any web server or static host.
- **euro-edge-source.zip**: the editable source (Astro 7.5.1, vanilla CSS).

## Languages
| Language | URL prefix | Example |
|---|---|---|
| English | none | `/compute/` |
| Polish | `/pl/` | `/pl/compute/` |
| German | `/de/` | `/de/compute/` |
| Ukrainian | `/uk/` | `/uk/compute/` |

- The header has a language switcher (dropdown on desktop, chips in the mobile menu) that keeps the visitor on the same page.
- Each page sets `<html lang>`, `og:locale` and `hreflang` alternates (plus `x-default` → English).
- Prices are formatted per language (en-IE, pl-PL, de-DE, uk-UA). Prices themselves are the same everywhere.
- No server-side language redirect is needed. If you add one (Accept-Language), make it a suggestion, never a forced redirect, so search engines can still reach every version.

## Stack
- Astro `7.5.1` (pinned exactly, because 7.5.2 does not install from npm) and `sharp` for image optimisation.
- Static output only. There is no database and no server runtime.
- Node.js 22 is required to build.

## Commands
| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server on port 4321 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npx astro check` | Type check; fails if a translation is missing a key |
| `node --experimental-strip-types --no-warnings scripts/check-i18n.mjs` | Checks translations: structure, list lengths, `{placeholders}` |

## Environment variables (build-time; rebuild after changing)
| Variable | Default | Purpose |
|---|---|---|
| `PUBLIC_LEAD_ENDPOINT` | empty | URL that receives quote and download forms as JSON POST. If empty, the forms open an email to the sales address instead. |
| `PUBLIC_NOINDEX` | `true` | Hides the site from search engines. Set it to `false` **only after** the UPRP and EUIPO filings. |

`.env.example` is included in the source.

## Hosting notes
- `trailingSlash: 'always'`, so every page is served as `/page/index.html`. This works by default on Netlify, Cloudflare Pages, Vercel and nginx (`try_files $uri $uri/ =404;`).
- Set the production URL in `astro.config.mjs` (`site:`). It is used for canonical and social-sharing tags.
- `404.html` is at the root; point the host's error page to it.
- `robots.txt` is generated automatically and follows `PUBLIC_NOINDEX`.
- Recommended: HTTPS, an HTTP→HTTPS redirect, and long cache headers on `/_astro/*` (those files have hashed names).

## Where to edit
| What | File |
|---|---|
| All text (per language) | `src/i18n/en.ts` (master), `pl.ts`, `de.ts`, `uk.ts` |
| Prices, contact email, company name, domain | `src/data/site.ts` |
| Images | `src/assets/img/*.jpg` (registry in `src/data/images.ts`) |
| Colours, fonts, spacing | `src/styles/global.css` |
| Form submission logic | `src/lib/leads.ts` |
| Page layouts (shared by all languages) | `src/views/*.astro` |
| Routes (thin wrappers) | `src/pages/*.astro` (EN), `src/pages/[lang]/*.astro` (PL/DE/UA) |

## Lead endpoint payload
Forms POST JSON (`Content-Type: application/json`). Any non-2xx response is shown to the visitor as an error.
- Every request includes `page`, `submittedAt` and `lang` (`en`, `pl`, `de` or `uk`).
- Option values (country, industry, timing, platform, `leadTime`) are always sent **in English**, whatever the page language, so CRM fields stay consistent. Only the labels shown to visitors are translated.
- With no endpoint configured, the pre-filled email to sales is in English and states the website language.
- `type: "quote"`: name, company, email, phone, country, industry, target delivery (`when`), intended use (`use`), `config` (platform, connectors, switch, quantity, customisation), `indicativeTotal`, `leadTime`.
- `type: "download"`: `resource` (datasheet id), `email`, `company`.

Any CRM webhook or form handler that accepts JSON will work, for example HubSpot, Pipedrive, Make/Zapier or Formspree. Add an auto-reply that sends the requested datasheet; use `lang` to reply in the visitor's language.

## Translation notes (for native-speaker review)
The PL, DE and UA texts are complete but machine-assisted. Please have a native speaker review them, especially the privacy notice. Deliberate choices:
- **German:** "Resources" is "Downloads" in the nav; industrial "elevators" are translated as "Getreidesilos" (grain elevators); formal "Sie".
- **Polish:** formal register; "netto" for prices excl. VAT; "RODO" and "Prezes UODO" in the privacy notice.
- **Ukrainian:** product names kept in Latin script; the "Industrial" tag is "Промисловість"; watchdog is "сторожовий таймер".
- Product names, part numbers and standards (Euro EDGE, Jetson Orin, IP67, MIL-STD-810H) are not translated.

## Before go-live
- [ ] Replace the AI concept images with real renders and photos.
- [ ] Replace the placeholder email `sales@euro-edge.eu`, the domain and the company details (KRS, NIP, address).
- [ ] Have a lawyer review the privacy notice (`/privacy/`, currently a draft).
- [ ] Confirm prices, lead times and test claims.
- [ ] Connect `PUBLIC_LEAD_ENDPOINT` and test one quote end to end.
- [ ] Keep `PUBLIC_NOINDEX=true` until the IP filings are made; password-protect any public preview before then.
- [ ] Native-speaker review of the PL, DE and UA texts (especially `/xx/privacy/`).
