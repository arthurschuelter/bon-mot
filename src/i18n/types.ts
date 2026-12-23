import type { GameSlug } from '../data/games';
import type { ChoiceHintKey } from '../data/passeComposeChoice';
import type { FillHintKey } from '../data/passeComposeFill';
import type { HalfHintKey } from '../data/passeComposeHalves';
import type { TranslateHintKey } from '../data/passeComposeTranslate';
import type { TopicCategory, TopicSlug } from '../data/topics';
import type { VocabularyCategorySlug } from '../data/vocabulary';

// Supported interface languages. Add a locale here, create its dictionary in
// this folder, and register it in index.tsx; the typed Messages shape keeps
// every new dictionary complete.
export const locales = ['en', 'pt', 'fr'] as const;
export type Locale = typeof locales[number];

export interface LanguageMeta {
  code: Locale;
  label: string;
  shortLabel: string;
}

export interface TopicCopy {
  title: string;
  description: string;
}

export type LibraryBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'examples'; items: { french: string; translation: string }[] };

export interface LibrarySection {
  id: string;
  title: string;
  blocks: LibraryBlock[];
}

export interface LibraryEntryCopy {
  title: string;
  summary: string;
  example: string;
  exampleTranslation: string;
  level: string;
  pattern: string;
  points: string[];
  tip: string;
  theory?: LibrarySection[];
}

export interface LibraryMessages {
  breadcrumbPage: string;
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  sectionLead: string;
  sectionEmphasis: string;
  openEntry: (title: string) => string;
  practiceLabel: (title: string) => string;
  readLabel: string;
  detail: {
    patternLabel: string;
    pointsLabel: string;
    exampleLabel: string;
    tipLabel: string;
    theoryLabel: string;
    practiceLead: string;
    practiceCta: (title: string) => string;
    backToLibrary: string;
  };
  entries: Record<TopicSlug, LibraryEntryCopy>;
}

export interface VocabularyCategoryCopy {
  title: string;
  description: string;
}

export interface VocabularyMessages {
  breadcrumbPage: string;
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  sectionLead: string;
  sectionEmphasis: string;
  openCategory: (title: string) => string;
  emptyTitle: string;
  emptyText: string;
  backToVocabulary: string;
  categories: Record<VocabularyCategorySlug, VocabularyCategoryCopy>;
}

export interface GameCopy {
  title: string;
  description: string;
  level: string;
}

export interface CatalogMessages {
  categories: Record<TopicCategory | 'all', string>;
  topics: Record<TopicSlug, TopicCopy>;
  games: Record<GameSlug, GameCopy>;
}

export interface CommonMessages {
  breadcrumb: string;
  practiceRoom: string;
  seeHowItWent: string;
  check: string;
  checkAgain: string;
  practiceAgain: string;
  backToTopic: (topic: string) => string;
  backLink: (topic: string) => string;
  newBadge: string;
  openCard: (title: string, isNew: boolean) => string;
  results: {
    firstTry: string;
    withHint: string;
    toReview: string;
  };
}

export interface PasseComposeMessages {
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  steps: {
    read: string;
    fill: string;
    check: string;
  };
  start: (count: number) => string;
  progress: (index: number, total: number) => string;
  promptLabel: string;
  subjectHelper: string;
  pastParticiple: string;
  blank: (position: number, label: string) => string;
  removeTile: (tile: string) => string;
  wordTiles: string;
  hintLabel: string;
  hintText: string;
  correctLabel: string;
  revealedLabel: string;
  fallbackHint: string;
  nextSentence: string;
  doneEyebrow: string;
  doneTitle: string;
  doneLead: (total: number, first: number, second: number) => string;
}

export interface PasseComposeMatchMessages {
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  steps: {
    drag: string;
    change: string;
    check: string;
  };
  start: (count: number) => string;
  bankLeft: (count: number) => string;
  selected: (tile: string) => string;
  bankInstruction: string;
  bankLabel: string;
  bankEmpty: string;
  blankWithTile: (tile: string, position: number) => string;
  blank: (position: number) => string;
  tryAgain: string;
  dropHere: string;
  hintLabel: string;
  answerShown: string;
  inPlace: (count: number) => string;
  needsLook: (count: number) => string;
  keepGoing: string;
  allComplete: string;
  allCompleteDetail: string;
  doneEyebrow: string;
  doneTitle: string;
  doneLead: (total: number, first: number, second: number) => string;
}

export interface PasseComposeFillMessages {
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  steps: {
    read: string;
    type: string;
    check: string;
  };
  start: (count: number) => string;
  progress: (index: number, total: number) => string;
  promptLabel: string;
  answerLabel: (position: number) => string;
  placeholder: string;
  inversionNote: string;
  hintLabel: string;
  hintText: string;
  correctLabel: string;
  revealedLabel: string;
  fallbackHint: string;
  nextSentence: string;
  doneEyebrow: string;
  doneTitle: string;
  doneLead: (total: number, first: number, second: number) => string;
  hints: Record<FillHintKey, string>;
}

export interface PasseComposeTranslateMessages {
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  steps: {
    read: string;
    type: string;
    check: string;
  };
  start: (count: number) => string;
  progress: (index: number, total: number) => string;
  promptLabel: string;
  answerLabel: (position: number) => string;
  placeholder: string;
  hintLabel: string;
  hintText: string;
  correctLabel: string;
  revealedLabel: string;
  fallbackHint: string;
  nextSentence: string;
  doneEyebrow: string;
  doneTitle: string;
  doneLead: (total: number, first: number, second: number) => string;
  hints: Record<TranslateHintKey, string>;
}

export interface PasseComposeChoiceMessages {
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  steps: {
    read: string;
    choose: string;
    check: string;
  };
  start: (count: number) => string;
  progress: (index: number, total: number) => string;
  promptLabel: string;
  optionGroup: string;
  optionLabel: (sentence: string, option: string) => string;
  hintLabel: string;
  hintText: string;
  correctLabel: string;
  revealedLabel: string;
  fallbackHint: string;
  nextSentence: string;
  doneEyebrow: string;
  doneTitle: string;
  doneLead: (total: number, first: number, second: number) => string;
  hints: Record<ChoiceHintKey, string>;
}

export interface PasseComposeHalvesMessages {
  eyebrow: string;
  titleLead: string;
  titleEmphasis: string;
  lead: string;
  steps: {
    choose: string;
    change: string;
    check: string;
  };
  start: (count: number) => string;
  bankLeft: (count: number) => string;
  selected: (tile: string) => string;
  bankInstruction: string;
  bankLabel: string;
  bankEmpty: string;
  blankWithTile: (tile: string, position: number) => string;
  blank: (position: number) => string;
  tryAgain: string;
  dropHere: string;
  hintLabel: string;
  answerShown: string;
  inPlace: (count: number) => string;
  needsLook: (count: number) => string;
  keepGoing: string;
  allComplete: string;
  allCompleteDetail: string;
  doneEyebrow: string;
  doneTitle: string;
  doneLead: (total: number, first: number, second: number) => string;
  hints: Record<HalfHintKey, string>;
}

export interface Messages {
  meta: {
    title: string;
    description: string;
  };
  language: {
    label: string;
  };
  sidebar: {
    homeLabel: string;
    sectionLabel: string;
    mainNavigation: string;
    practiceRoom: string;
    grammarLibrary: string;
    vocabulary: string;
    streakTitle: string;
    streakText: string;
    greeting: string;
    learningSpace: string;
    collapseLabel: string;
    expandLabel: string;
  };
  home: {
    breadcrumbSection: string;
    breadcrumbPage: string;
    dailyNote: string;
    eyebrow: string;
    titleLead: string;
    titleEmphasis: string;
    description: string;
    browseTopics: string;
    heroLabel: string;
    chooseLead: string;
    chooseEmphasis: string;
    categoriesLabel: string;
    topicCount: (count: number) => string;
    footerMade: string;
    footerEmphasis: string;
    footerProgress: string;
  };
  topic: {
    noGamesLead: string;
    noGamesEmphasis: string;
    chooseLead: string;
    chooseEmphasis: string;
  };
  library: LibraryMessages;
  vocabulary: VocabularyMessages;
  placeholder: {
    panelTitle: string;
    panelText: string;
  };
  notFound: {
    topic: string;
    practice: string;
    vocabulary: string;
    libraryEntry: string;
    back: string;
    backVocabulary: string;
    backLibrary: string;
  };
  catalog: CatalogMessages;
  common: CommonMessages;
  passeCompose: PasseComposeMessages;
  passeComposeMatch: PasseComposeMatchMessages;
  passeComposeFill: PasseComposeFillMessages;
  passeComposeTranslate: PasseComposeTranslateMessages;
  passeComposeChoice: PasseComposeChoiceMessages;
  passeComposeHalves: PasseComposeHalvesMessages;
}
