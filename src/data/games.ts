export type GameIcon = 'clock' | 'book' | 'spark' | 'grid' | 'check';
export type GameTone = 'tone-peach' | 'tone-lilac' | 'tone-mint' | 'tone-blue' | 'tone-yellow' | 'tone-rose';

// Structural game catalog. Titles, descriptions, and levels live in src/i18n.
export const games = [
  { createdAt: '2026-11-02T10:35:40-03:00', slug: 'passe-compose', topicSlug: 'passe-compose', icon: 'clock', tone: 'tone-peach' },
  { createdAt: '2026-11-26T12:00:00-03:00', slug: 'passe-compose-match', topicSlug: 'passe-compose', icon: 'grid', tone: 'tone-mint' },
  { createdAt: '2026-12-23T09:00:00-03:00', slug: 'passe-compose-fill', topicSlug: 'passe-compose', icon: 'check', tone: 'tone-yellow' },
  { createdAt: '2026-12-23T09:05:00-03:00', slug: 'passe-compose-choice', topicSlug: 'passe-compose', icon: 'spark', tone: 'tone-rose' },
  { createdAt: '2026-12-23T09:10:00-03:00', slug: 'passe-compose-translate', topicSlug: 'passe-compose', icon: 'book', tone: 'tone-lilac' },
  { createdAt: '2026-12-23T09:15:00-03:00', slug: 'passe-compose-halves', topicSlug: 'passe-compose', icon: 'grid', tone: 'tone-blue' },
  // { createdAt: '2026-11-02T10:35:40-03:00', slug: 'imparfait', title: 'Imparfait or not?', topicSlug: 'imparfait', description: 'Set the scene and talk about the way things used to be.', level: 'A2 · 4 MIN', icon: 'book', tone: 'tone-lilac' },
  // { createdAt: '2026-11-02T10:35:40-03:00', slug: 'past-tense-mix', title: 'A tale of two tenses', topicSlug: 'past-tense-mix', description: 'Choose the right past tense to bring a little story to life.', level: 'B1 · 6 MIN', icon: 'spark', tone: 'tone-mint' },
  // { createdAt: '2026-11-02T10:35:40-03:00', slug: 'present-tense', title: 'Present tense, present moment', topicSlug: 'present-tense', description: 'Give everyday verbs their proper endings, one turn at a time.', level: 'A1 · 3 MIN', icon: 'grid', tone: 'tone-blue' },
  // { createdAt: '2026-11-02T10:35:40-03:00', slug: 'agreement', title: 'Make it agree', topicSlug: 'agreement', description: 'Bring nouns and adjectives into harmony.', level: 'A2 · 4 MIN', icon: 'check', tone: 'tone-yellow' },
  // { createdAt: '2026-11-02T10:35:40-03:00', slug: 'pronouns', title: 'Pronoun swap', topicSlug: 'pronouns', description: 'Trade names for the right little words and keep the flow.', level: 'B1 · 5 MIN', icon: 'spark', tone: 'tone-rose' }

] as const;

export type Game = typeof games[number];
export type GameSlug = Game['slug'];
