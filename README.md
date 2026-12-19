# Euro EDGE website

A fast, media-rich B2B website for Euro EDGE rugged NVIDIA Jetson Orin edge-compute modules. It works as a **product showcase plus a "configure & request quote" flow**, not an online shop.

Built with [Astro](https://astro.build) (static output) and vanilla CSS. Images are optimized to responsive WebP automatically.

## Pages

| Route | Purpose |
|---|---|
| `/` | Cinematic hero, film storyboard, before/after consolidation, platform, interactive 1:1 physical scale comparator, applications, comparison, QA proof, FAQ |
| `/compute/` | Rugged Compute: interactive 3D exploded view (centered/responsive Z-stack in `ExplodedView.astro`), physical scale comparator, tiered spec table, gated downloads |
| `/duo/` | EuroEdge Duo (`105 × 85 mm`, `LTC4359` 100 V power front-end, `ISO1430/ISO1410`): interactive solo/cluster & failover simulator, SYNC-LINK modes, physical scale comparator, Twin-Cluster software, specs, downloads |
| `/switch/` | Managed IP67 Switch & Smart Power Hub: interactive link-bonding and remote power-cycle demos, physical scale comparator |
| `/applications/` | UAV, USV, UGV and industrial use cases (anchors `#uav`, `#usv`, `#ugv`, `#industrial`) |
| `/customization/` | Core platform + fast customization offer and 6-week timeline |
| `/quality/` | 7-step QA pipeline and compliance marks |
| `/resources/` | Gated datasheets, STEP models, guides, FAQ (including EuroEdge Duo resources) |
| `/company/`, `/privacy/` | Company profile and a draft GDPR notice |
| `/configure/` | Configurator (Rugged Compute + EuroEdge Duo) → details & export screening → confirmation (`?product=duo`, `?mode=cluster`, `?stack=1`, `?custom=1` presets) |

Every page also exists in **Polish (`/pl/…`), German (`/de/…`) and Ukrainian (`/uk/…`)** — **45 static pages** total including `404.html`. English stays at the root with no prefix. A language switcher in the header keeps visitors on the same page, and each page has `hreflang` alternates plus `x-default`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist
npm run preview
```

> Astro is pinned to `7.5.1` because `7.5.2` couldn't be installed from the registry at build time.

## Configure

Copy `.env.example` to `.env`:

- `PUBLIC_LEAD_ENDPOINT`: URL that quote and download requests are POSTed to as JSON (Formspree, HubSpot forms API, Make/Zapier webhook or your own API). If it's empty, the site opens the visitor's email client with a pre-filled request to the address in `src/data/site.ts`.
- `PUBLIC_NOINDEX`: `true` (default) adds `noindex` and makes `robots.txt` disallow all crawling. **Set it to `false` only at public launch.**

- **Text** (copy, specs, FAQ, form labels) lives in the dictionaries `src/i18n/en.ts` (master), `pl.ts`, `de.ts` and `uk.ts`. The translations are typed against the English one, so a missing key fails `npx astro check`.
- **Language-independent data** (prices, contact email, company name, domain, nav order) lives in **`src/data/site.ts`**.
- **Pages & components:** shared page layouts are in `src/views/*.astro` (`Home.astro`, `Compute.astro`, `Duo.astro`, etc.) and interactive widgets in `src/components/*.astro` (including `DuoDemo.astro`). `src/pages/*.astro` (English) and `src/pages/[lang]/*.astro` (`pl`, `de`, `uk`) are thin route wrappers.
- **Images:** registered in `src/data/images.ts` (files in `src/assets/img/`, including `switch-module.jpg`, `stack.jpg`, `duo.jpg`, and `duo-stack.jpg`).

## Translations

```bash
npx astro check                                                   # types: every dictionary matches en.ts
node --experimental-strip-types --no-warnings scripts/check-i18n.mjs  # structure, array lengths, {placeholders}
```

When you change English text, change the same key in `pl.ts`, `de.ts` and `uk.ts`, then run both commands.

To add a language (for example `cs`):
1. Add it to `locales` and `langMeta` in `src/i18n/config.ts`, and to the language regex in `stripLang`.
2. Create `src/i18n/cs.ts` that exports a `Dict` (copy `en.ts` and translate the values).
3. Add the file to the `import.meta.glob` in `src/i18n/index.ts`.

Form option values (country, industry, timing, platform) are sent to sales in English whatever the page language; only the visible labels are translated. The sales email/payload includes the visitor's language and selected product (`"compute"` or `"duo"`).

## Before launch: checklist

- [ ] **File the EUIPO designs and the UPRP utility models first.** Keep `PUBLIC_NOINDEX=true` and keep all previews/renders private until EUIPO and UPRP applications have been filed at least 48 h before public disclosure.
- [ ] Replace the AI concept images in `src/assets/img/` (including `duo.jpg`) with real product photography, CAD renders and lab and field footage.
- [ ] Replace the placeholder contact email, company details and domain (`src/data/site.ts`, `astro.config.mjs`).
- [ ] Confirm final indicative EuroEdge Duo pricing (currently live from €2,200 solo / €4,200 cluster) and €25,000 custom platform NRE once production BOM and assembly costs are locked.
- [ ] Connect `PUBLIC_LEAD_ENDPOINT` to the CRM and set up the auto-reply that sends datasheets (including `ds-duo`, `step-duo`, `guide-sync-link`).
- [ ] Have counsel review the privacy notice; add a cookie banner if analytics are added.
- [ ] Confirm the final prices, volume discounts and the MIL-STD-810H and EN 55032 claims once testing is complete.
- [ ] Have native speakers review the PL, DE and UA texts, especially the privacy notice and legal wording.

## Deploy

The output is static, so any static host works: Netlify, Vercel, Cloudflare Pages, or an EU host such as OVH or Hetzner with nginx. Build with `npm run build` and publish `dist/`.
