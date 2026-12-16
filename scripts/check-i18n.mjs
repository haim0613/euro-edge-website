// Compare dictionary structure across languages and flag untranslated strings.
import { en } from '../src/i18n/en.ts';
import { pl } from '../src/i18n/pl.ts';
import { de } from '../src/i18n/de.ts';
import { uk } from '../src/i18n/uk.ts';

const problems = [];
const same = {};
const ph = (s) => (s.match(/\{\w+\}|<br\/>|&nbsp;|&amp;/g) || []).sort().join(',');
function walk(a, b, path, code) {
  if (typeof a === 'string') {
    if (typeof b !== 'string') return problems.push(`${code} ${path}: not a string`);
    if (ph(a) !== ph(b)) problems.push(`${code} ${path}: placeholders/HTML differ (${ph(a)} vs ${ph(b)})`);
    if (a === b && /[a-z]{4,}/.test(a)) (same[code] ||= []).push(`${path} = ${a.slice(0, 60)}`);
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return problems.push(`${code} ${path}: array length ${a.length} vs ${b?.length}`);
    a.forEach((x, i) => walk(x, b[i], `${path}[${i}]`, code));
    return;
  }
  const ka = Object.keys(a), kb = Object.keys(b || {});
  if (ka.join() !== kb.join()) problems.push(`${code} ${path}: keys differ`);
  for (const k of ka) {
    if (['id', 'image', 'kind'].includes(k) && a[k] !== b?.[k]) problems.push(`${code} ${path}.${k} changed`);
    walk(a[k], b?.[k], `${path}.${k}`, code);
  }
}
for (const [code, d] of Object.entries({ pl, de, uk })) walk(en, d, '', code);
console.log('PROBLEMS:', problems.length ? '\n' + problems.join('\n') : 'none');
for (const [code, list] of Object.entries(same)) console.log(`\n${code}: ${list.length} strings identical to English\n  ` + list.join('\n  '));
