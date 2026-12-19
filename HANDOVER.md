# Euro EDGE Website — Developer Handover

**Build:** 45 static pages (11 pages × English, Polish, German, Ukrainian + 404), built with no errors; `astro check` reports 0 errors.

## What's new in this release
- Added **EuroEdge Duo** product page (`/duo/`, `/pl/duo/`, `/de/duo/`, `/uk/duo/`) synced to the locked **v2.0** public specifications (`105 × 85 mm`, Analog Devices `LTC4359` 80 V op / 100 V surge-coordinated OR-ing, `ISO1430 / ISO1410` RS-485, automatic Orin Nano/NX rail selection), with interactive Solo / Active-Standby / Active-Active & fault-failover simulator (`DuoDemo.astro`), SYNC-LINK & Twin Bridge overview, Twin-Cluster software stack, security pillars, solo vs. paired specification tabs, and gated downloads.
- Fixed the interactive 3D hardware exploded view (`src/components/ExplodedView.astro` on `/compute/` across EN/PL/DE/UA and the standalone prototype) so all 6 layers remain centered/lowered inside the viewport at both 70% auto-explode and 100% max explode across desktop and mobile screens.
- Updated homepage platform showcase to 4 cards (adding `EuroEdge Duo` with **Quote on request**) and added `Duo` to desktop, mobile, and footer navigation across all 4 languages.
- Added 3 gated engineering downloads (`ds-duo`, `step-duo`, `guide-sync-link`) on `/duo/` and `/resources/`.
- Extended `/configure/` with a platform architecture selector (`Rugged Compute` vs. `EuroEdge Duo`), Duo mode/tier/camera/Twin Bridge options (`?product=duo`, `?mode=cluster`), and sequential section numbering.
- Added uniform hardware renders `src/assets/img/duo.jpg`, `src/assets/img/switch-module.jpg`, `src/assets/img/duo-stack.jpg`, and regenerated `src/assets/img/stack.jpg` (registered in `src/data/images.ts`) so single-unit (`hero-module.jpg`, `switch-module.jpg`), 2-unit (`duo.jpg`, `stack.jpg`), and 3-unit (`duo-stack.jpg`) product views match the rubber-bumpered chassis design across Home, Switch, Duo, Customization, Film, and the 6 configurator states.
- Renamed Module 2 across all 4 languages and configurator/email payloads to **Managed IP67 Switch & Smart Power Hub** (nav/short label: `Switch & Power Hub`; stack title: `Compute + Power Hub`; pricing unchanged at `€2,200` excl. VAT).
- Added interactive proportional 1:1 physical scale comparator (`src/components/ScaleCompare.astro`) on Home, `/compute/`, `/duo/`, and `/switch/` comparing Duo `1×`, Rugged Compute, Switch & Power Hub, and Full Stack next to a 6.3" Smartphone, 330 ml Soda Can, Credit/ID Card, and 14" Laptop in Top-Down Footprint and Side-Elevation Height views (`mm`/`in`).
- Published live **EuroEdge Duo** indicative pricing (`1× Solo`: €2,200 Nano / €3,200 NX 8GB / €4,200 NX 16GB; `2× Cluster`: €4,200 / €6,200 / €8,000; GMSL2 +€250/node; Twin Bridge +€350; MIL +€150/node) on Home, `/duo/`, and `/configure/`, added the 6-card **Multi-signal I/O & hardware advantages** section on `/duo/` (highlighting onboard Infineon OPTIGA SLB 9672 TPM 2.0 security chip, multi-format video, 5 kVrms isolated buses, 100 V power front-end, swappable IP68 faceplates, and distributed cooling), and raised custom platform design NRE to **€25,000** (`€25k`) across all 4 languages.

## Files (Google Drive)
- **euro-edge-site.zip**: the complete ready-to-host build (all of `dist/`). Unzip over the web root to deploy cleanly with matching `/_astro/*` asset hashes.
- **euro-edge-source.zip**: the complete editable Astro `7.5.1` source (vanilla CSS).
- **euro-edge-new-pages-and-fixes.zip**: developer delta package containing all new/updated source files, git diff patch, freshly built updated pages (`home`, `duo`, `switch`, `compute`, `configure`, `resources`, `customization`, and `/_astro/*` across EN/PL/DE/UA), and the updated standalone HTML prototype.

## Languages
| Language | URL prefix | Example |
|---|---|---|
| English | none | `/compute/`, `/duo/` |
| Polish | `/pl/` | `/pl/compute/`, `/pl/duo/` |
| German | `/de/` | `/de/compute/`, `/de/duo/` |
| Ukrainian | `/uk/` | `/uk/compute/`, `/uk/duo/` |

- The header has a language switcher (dropdown on desktop, chips in the mobile menu) that keeps the visitor on the same page.
- Each page sets `<html lang>`, `og:locale` and `hreflang` alternates (plus `x-default` → English).
- Prices are formatted per language (en-IE, pl-PL, de-DE, uk-UA). EuroEdge Duo currently displays localized **Quote on request** across cards, specs, and configurator.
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
| `PUBLIC_NOINDEX` | `true` | Hides the site from search engines. Set it to `false` **only after** the UPRP and EUIPO filings (48-hour novelty gate). |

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
| Images (including `duo.jpg` concept image) | `src/assets/img/*.jpg` (registry in `src/data/images.ts`) |
| Colours, fonts, spacing | `src/styles/global.css` |
| Form submission logic | `src/lib/leads.ts` |
| Page layouts (shared by all languages) | `src/views/*.astro` (`Duo.astro`, `Configure.astro`, etc.) |
| Interactive components | `src/components/*.astro` (`DuoDemo.astro`, `SwitchDemos.astro`, `ExplodedView.astro`) |
| Routes (thin wrappers) | `src/pages/*.astro` (EN), `src/pages/[lang]/*.astro` (PL/DE/UA) |

## Lead endpoint payload
Forms POST JSON (`Content-Type: application/json`). Any non-2xx response is shown to the visitor as an error.
- Every request includes `page`, `submittedAt` and `lang` (`en`, `pl`, `de` or `uk`).
- Option values (country, industry, timing, platform, `leadTime`) are always sent **in English**, whatever the page language, so CRM fields stay consistent. Only the labels shown to visitors are translated.
- With no endpoint configured, the pre-filled email to sales is in English and states the website language.
- `type: "quote"`: includes `product` (`"compute"` or `"duo"`), name, company, email, phone, country, industry, target delivery (`when`), intended use (`use`), `config`, `indicativeTotal`, and `leadTime`.
  - When `product === "compute"`: `config` contains `{ plat, conn, sw, qty, custom }`, numeric `indicativeTotal` in EUR, and `leadTime` (`"3 weeks"`..`"6 weeks"`).
  - When `product === "duo"`: `config` contains `{ duoMode, duoTier, duoCam, twinBridge, conn, sw, qty, custom }`, `indicativeTotal: null`, and `leadTime: "Confirmed with quote"`.
- `type: "download"`: `resource` (`ds-compute`, `ds-switch`, `step-compute`, `guide-integration`, `guide-bsp`, `cert-pack`, `ds-duo`, `step-duo`, `guide-sync-link`), `email`, `company`.

Any CRM webhook or form handler that accepts JSON will work, for example HubSpot, Pipedrive, Make/Zapier or Formspree. Add an auto-reply that sends the requested datasheet (including the three new Duo files); use `lang` to reply in the visitor's language.

## Translation notes (for native-speaker review)
The PL, DE and UA texts are complete but machine-assisted. Please have a native speaker review them, especially the privacy notice. Deliberate choices:
- **German:** "Resources" is "Downloads" in the nav; industrial "elevators" are translated as "Getreidesilos" (grain elevators); "Quote on request" is "Angebot auf Anfrage"; formal "Sie".
- **Polish:** formal register; "netto" for prices excl. VAT; "RODO" and "Prezes UODO" in the privacy notice; "Quote on request" is "Wycena indywidualna".
- **Ukrainian:** product names kept in Latin script (`EuroEdge Duo`, `SYNC-LINK`, `Twin Bridge`, `Jetson Orin`); the "Industrial" tag is "Промисловість"; watchdog is "сторожовий таймер"; "Quote on request" is "Ціна за запитом".
- Product names, part numbers and standards (Euro EDGE, EuroEdge Duo, Jetson Orin, SYNC-LINK, IP67/IP68, MIL-STD-810H) are not translated.

## Before go-live
- [ ] Replace the AI concept images (including `src/assets/img/duo.jpg`) with real renders and photos.
- [ ] Replace the placeholder email `sales@euro-edge.eu`, the domain and the company details (KRS, NIP, address).
- [ ] Have a lawyer review the privacy notice (`/privacy/`, currently a draft).
- [ ] Confirm prices (including setting EuroEdge Duo public retail pricing once locked), lead times and test claims.
- [ ] Connect `PUBLIC_LEAD_ENDPOINT` and test both Rugged Compute and EuroEdge Duo quote payloads plus Duo download IDs end to end.
- [ ] Keep `PUBLIC_NOINDEX=true` until the EUIPO/UPRP IP filings are lodged (48-hour novelty gate); password-protect any public preview before then.
- [ ] Native-speaker review of the PL, DE and UA texts (especially `/xx/privacy/` and `/xx/duo/`).
