// Structural topic catalog. Display copy lives in src/i18n so every locale can
// provide its own title and description without duplicating the catalog here.
export const topicCategories = ['pastTenses', 'verbForms', 'grammar'] as const;
export type TopicCategory = typeof topicCategories[number];

export const topics = [
  { slug: 'passe-compose', category: 'pastTenses', icon: 'clock', tone: 'tone-peach' },
  { slug: 'imparfait', category: 'pastTenses', icon: 'book', tone: 'tone-lilac' },
  { slug: 'past-tense-mix', category: 'pastTenses', icon: 'spark', tone: 'tone-mint' },
  { slug: 'present-tense', category: 'verbForms', icon: 'grid', tone: 'tone-blue' },
  { slug: 'agreement', category: 'grammar', icon: 'check', tone: 'tone-yellow' },
  { slug: 'pronouns', category: 'grammar', icon: 'spark', tone: 'tone-rose' }
] as const;

export type Topic = typeof topics[number];
export type TopicSlug = Topic['slug'];

export function topicPath(slug: TopicSlug) {
  return `/topics/${slug}`;
}

export function libraryEntryPath(slug: TopicSlug) {
  return `/library/${slug}`;
}
