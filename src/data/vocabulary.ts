// Structural vocabulary catalog. Display copy lives in src/i18n so every locale
// can provide its own category titles and descriptions.
export const vocabularyCategories = [
  { slug: 'everyday-life', icon: 'grid', tone: 'tone-mint' },
  { slug: 'food-and-drink', icon: 'spark', tone: 'tone-peach' },
  { slug: 'travel', icon: 'book', tone: 'tone-blue' },
  { slug: 'home-and-family', icon: 'grid', tone: 'tone-yellow' },
  { slug: 'work-and-study', icon: 'book', tone: 'tone-lilac' },
  { slug: 'nature-and-weather', icon: 'spark', tone: 'tone-rose' }
] as const;

export type VocabularyCategory = typeof vocabularyCategories[number];
export type VocabularyCategorySlug = VocabularyCategory['slug'];

export function vocabularyCategoryPath(slug: VocabularyCategorySlug) {
  return `/vocabulary/${slug}`;
}
