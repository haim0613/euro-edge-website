# Euro EDGE Website — Developer Handover

**Build:** 11 static pages, 2.7 MB, built with no errors. Source is commit `6ffbb3d` plus a `.gitignore` update.

## Files (Google Drive)
- **euro-edge-site.zip**: the ready-to-host build (the contents of `dist/`). Upload it as is to any web server or static host.
- **euro-edge-source.zip**: the editable source (Astro 7.5.1, vanilla CSS).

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
| All text, prices, specs, FAQs, contact details | `src/data/site.ts` |
| Images | `src/assets/img/*.jpg` (registry in `src/data/images.ts`) |
| Colours, fonts, spacing | `src/styles/global.css` |
| Form submission logic | `src/lib/leads.ts` |
| Pages | `src/pages/*.astro` |

## Lead endpoint payload
Forms POST JSON (`Content-Type: application/json`). Any non-2xx response is shown to the visitor as an error.
- Every request includes `page` and `submittedAt`.
- `type: "quote"`: name, company, email, phone, country, industry, target delivery (`when`), intended use (`use`), `config` (platform, connectors, switch, quantity, customisation), `indicativeTotal`, `leadTime`.
- `type: "download"`: `resource` (datasheet id), `email`, `company`.

Any CRM webhook or form handler that accepts JSON will work, for example HubSpot, Pipedrive, Make/Zapier or Formspree. Add an auto-reply that sends the requested datasheet.

## Before go-live
- [ ] Replace the AI concept images with real renders and photos.
- [ ] Replace the placeholder email `sales@euro-edge.eu`, the domain and the company details (KRS, NIP, address).
- [ ] Have a lawyer review the privacy notice (`/privacy/`, currently a draft).
- [ ] Confirm prices, lead times and test claims.
- [ ] Connect `PUBLIC_LEAD_ENDPOINT` and test one quote end to end.
- [ ] Keep `PUBLIC_NOINDEX=true` until the IP filings are made; password-protect any public preview before then.
- [ ] Optional: add PL, DE and HE translations.
