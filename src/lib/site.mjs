/* Site-wide constants and the path helpers the layout uses.
 *
 * Every link the layout writes is relative (`../about.html`), as on the static site,
 * so the pages also work opened from disk and on any host.
 */
import path from 'node:path';
import en from '../i18n/en.json';
import pt from '../i18n/pt.json';
import de from '../i18n/de.json';
import fr from '../i18n/fr.json';
import es from '../i18n/es.json';

export const ORIGIN = 'https://www.lumenandpixel.com';

/* The release version on the four shared files (`/base.css?v=1.65`). Pages still in
   public/ carry their own copy; html-structure fails if the two ever differ. */
export const VERSION = '1.65';

/* Language order: the switcher, hreflang and og:locale:alternate all follow it. */
export const LANGS = ['en', 'pt', 'de', 'fr', 'es'];
export const STRINGS = { en, pt, de, fr, es };

/* The file a page is in for a language: `about.html` → `pt/about.html`. */
export const fileOf = (lang, page) => (lang === 'en' ? page : `${lang}/${page}`);

/* The public URL of a file: `pt/index.html` → https://…/pt/ */
export const urlOf = file => `${ORIGIN}/${file.replace(/(^|\/)index\.html$/, '$1')}`;

/* A relative link from one file to another: ('pt/index.html', 'index.html') → '../index.html'. */
export function rel(from, to) {
  const [target, hash = ''] = to.split('#');
  const out = path.posix.relative(path.posix.dirname(from), target) || path.posix.basename(target);
  return hash ? `${out}#${hash}` : out;
}
