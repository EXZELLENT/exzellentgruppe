// All internal links go through here so they respect the GitHub Pages base path.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export type Lang = 'de' | 'en';
export const home = (lang: Lang) => href(lang === 'de' ? '' : 'en/');
