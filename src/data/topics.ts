export const topics = [
  {
    slug: 'passe-compose',
    title: 'Passé composé',
    category: 'Past tenses',
    description: 'Talk about completed actions with avoir, être, and past participles.',
    icon: 'clock',
    tone: 'tone-peach'
  },
  {
    slug: 'imparfait',
    title: 'Imparfait',
    category: 'Past tenses',
    description: 'Describe past habits and set the scene for a story.',
    icon: 'book',
    tone: 'tone-lilac'
  },
  {
    slug: 'past-tense-mix',
    title: 'Passé composé vs. imparfait',
    category: 'Past tenses',
    description: 'Choose between the two past tenses as a story unfolds.',
    icon: 'spark',
    tone: 'tone-mint'
  },
  {
    slug: 'present-tense',
    title: 'Present tense',
    category: 'Verb forms',
    description: 'Practice conjugating everyday French verbs in the present.',
    icon: 'grid',
    tone: 'tone-blue'
  },
  {
    slug: 'agreement',
    title: 'Adjective agreement',
    category: 'Grammar',
    description: 'Match adjectives to their nouns in gender and number.',
    icon: 'check',
    tone: 'tone-yellow'
  },
  {
    slug: 'pronouns',
    title: 'Pronouns',
    category: 'Grammar',
    description: 'Use pronouns to replace nouns and avoid repetition.',
    icon: 'spark',
    tone: 'tone-rose'
  }
] as const;

export type Topic = typeof topics[number];

export function topicPath(slug: Topic['slug']) {
  return `/topics/${slug}`;
}
