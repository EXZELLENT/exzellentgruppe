import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type Post = CollectionEntry<'news'>;
export const slugOf = (post: Post) => post.id.split('/').at(-1)!;
export const langOf = (post: Post) => post.id.split('/')[0] as Lang;
export const newsBase: Record<Lang, string> = { de: 'presse/', en: 'en/news/' };
export const postPath = (post: Post) => `${newsBase[langOf(post)]}${slugOf(post)}/`;

/** Published posts in one language, newest first. */
export async function postsIn(lang: Lang): Promise<Post[]> {
  const all = await getCollection('news', (p) => !p.data.draft && langOf(p) === lang);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
