# Euro EDGE website

A fast, media-rich B2B website for Euro EDGE rugged NVIDIA Jetson Orin edge-compute modules. It works as a **product showcase plus a "configure & request quote" flow**, not an online shop.

Built with [Astro](https://astro.build) (static output) and vanilla CSS. Images are optimized to responsive WebP automatically.

## Pages

| Route | Purpose |
|---|---|
| `/` | Cinematic hero, film storyboard, before/after consolidation, platform, applications, comparison, QA proof, FAQ |
| `/compute/` | Rugged Compute: interactive 3D exploded view, tiered spec table, gated downloads |
| `/switch/` | Multi-Comm & Power Switch: interactive link-bonding and remote power-cycle demos |
| `/applications/` | UAV, USV, UGV and industrial use cases (anchors `#uav`, `#usv`, `#ugv`, `#industrial`) |
| `/customization/` | Core platform + fast customization offer and 6-week timeline |
| `/quality/` | 7-step QA pipeline and compliance marks |
| `/resources/` | Gated datasheets, STEP models, guides, FAQ |
| `/company/`, `/privacy/` | Company profile and a draft GDPR notice |
| `/configure/` | Configurator → details & export screening → confirmation (`?stack=1`, `?custom=1` presets) |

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

All copy, prices, specs, FAQ and contact details live in **`src/data/site.ts`**.
Images are registered in `src/data/images.ts` (files in `src/assets/img/`).

## Before launch: checklist

- [ ] **File the EUIPO designs and the UPRP utility models first.** The v5 plan says utility models must be filed at least 48 h before any renders or specs go public. Keep the site private and noindexed until then.
- [ ] Replace the AI concept images in `src/assets/img/` with real product photography, CAD renders and lab and field footage.
- [ ] Replace the placeholder contact email, company details and domain (`src/data/site.ts`, `astro.config.mjs`).
- [ ] Connect `PUBLIC_LEAD_ENDPOINT` to the CRM and set up the auto-reply that sends datasheets.
- [ ] Have counsel review the privacy notice; add a cookie banner if analytics are added.
- [ ] Confirm the final prices, volume discounts and the MIL-STD-810H and EN 55032 claims once testing is complete.
- [ ] Add PL and DE (and optionally HE) translations.

## Deploy

The output is static, so any static host works: Netlify, Vercel, Cloudflare Pages, or an EU host such as OVH or Hetzner with nginx. Build with `npm run build` and publish `dist/`.
