/**
 * Language configuration. English lives at the site root (/compute/), other languages
 * under a prefix (/pl/compute/, /de/compute/, /uk/compute/).
 */
export const locales = ['en', 'pl', 'de', 'uk'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';
/** Languages that get a URL prefix (used by src/pages/[lang]/*). */
export const prefixedLocales = locales.filter((l) => l !== defaultLang) as Exclude<Lang, 'en'>[];

export const langMeta: Record<Lang, { label: string; short: string; htmlLang: string; og: string; intl: string }> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', og: 'en_GB', intl: 'en-IE' },
  pl: { label: 'Polski', short: 'PL', htmlLang: 'pl', og: 'pl_PL', intl: 'pl-PL' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', og: 'de_DE', intl: 'de-DE' },
  uk: { label: 'Українська', short: 'UA', htmlLang: 'uk', og: 'uk_UA', intl: 'uk-UA' },
};

/** Localised path: lp('pl', '/compute/') → '/pl/compute/'. Keeps query strings and #hashes. */
export const lp = (lang: Lang, path = '/') => (lang === defaultLang ? path : `/${lang}${path}`);

/** Removes a language prefix from a pathname: '/pl/compute/' → '/compute/'. */
export function stripLang(pathname: string) {
  const m = pathname.match(/^\/(pl|de|uk)(\/.*)?$/);
  return m ? m[2] || '/' : pathname;
}

/** Euro formatter for a language, no decimals: en €2,200 · pl 2200 € · de 2.200 € · uk 2200 €. */
export const makeEur = (intl: string) => {
  const f = new Intl.NumberFormat(intl, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  return (n: number) => f.format(Math.round(n));
};

/** Fills {placeholders}: fmt('Hi {name}', { name: 'Ana' }). */
export const fmt = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));

/** JSON that is safe to embed in <script type="application/json">. */
export const scriptJson = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');
