/**
 * Build a trailing-slash marketing path for a locale prefix.
 * localePath('en', '/services/ai-assistants') → '/en/services/ai-assistants/'
 * localePath('ua', 'products/legal') → '/ua/products/legal/'
 *
 * Empty path under English returns the preferred apex home `/`.
 * Empty path under Ukrainian returns `/ua/`.
 */
export function localePath(lang: string, path = ''): string {
  const prefix = lang === 'ua' ? 'ua' : 'en';
  const cleaned = path.replace(/^\/+/, '').replace(/\/+$/, '');

  if (!cleaned) {
    return prefix === 'en' ? '/' : `/${prefix}/`;
  }

  return `/${prefix}/${cleaned}/`;
}
