import { en, type Dict } from './en';
import { type Lang } from './config';

export * from './config';
export type { Dict };

// Each language file exports one dictionary typed as `Dict` (pl.ts → `export const pl: Dict`).
// A missing language falls back to English, so the build never breaks while a translation is in progress.
const modules = import.meta.glob<Record<string, Dict>>(['./pl.ts', './de.ts', './uk.ts'], { eager: true });
const dicts: Record<string, Dict> = { en };
for (const [path, mod] of Object.entries(modules)) {
  const code = path.slice(2, -3);
  if (mod[code]) dicts[code] = mod[code];
}

export const getDict = (lang: Lang): Dict => dicts[lang] ?? en;
/** English dictionary, used for values sent to the sales team (form option values, email summaries). */
export const enDict = en;
