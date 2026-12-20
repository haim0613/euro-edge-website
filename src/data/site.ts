/**
 * Company details and prices for the Euro EDGE website (the same in every language).
 * All visible text lives in src/i18n/{en,pl,de,uk}.ts.
 */

export const site = {
  name: 'Euro EDGE',
  legalName: 'Euro EDGE Sp. z o.o.',
  // TODO: replace with the real company contact details before launch.
  email: 'sales@euro-edge.com',
  url: 'https://euro-edge.com',
};

/** Indicative pricing in EUR, excl. VAT (source: business plan v5 & Duo v2.0). */
export const pricing = {
  nano: 2200,
  nx: 4200,
  duo: {
    nano: 2200,
    nx8: 3200,
    nx16: 4200,
  },
  duoCluster: {
    nano: 4200,
    nx8: 6200,
    nx16: 8000,
  },
  duoGmslPerNode: 250,
  twinBridge: 350,
  milConnectors: 150,
  switch: 2200,
  nre: 25000,
  customMinQty: 25,
  /** [minQty, discount] — indicative only, confirmed in the formal quote. */
  volume: [
    [50, 0.15],
    [25, 0.1],
    [10, 0.05],
  ] as [number, number][],
};

/** English euro format (€2,200), used in emails to the sales team. Pages use makeEur(lang). */
export const eur = (n: number) => '€' + Math.round(n).toLocaleString('en-US');

/** Navigation order (labels come from the dictionary `nav` section). */
export const navItems = [
  { href: '/compute/', key: 'compute' },
  { href: '/duo/', key: 'duo' },
  { href: '/switch/', key: 'switch' },
  { href: '/applications/', key: 'applications' },
  { href: '/customization/', key: 'customization' },
  { href: '/quality/', key: 'quality' },
  { href: '/resources/', key: 'resources' },
] as const;
