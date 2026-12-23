import type { Messages } from './types';

export const en: Messages = {
  meta: {
    title: 'Bon Mot — French practice, one little game at a time',
    description: 'A little French grammar practice goes a long way. Explore bite-sized minigames for past tenses and more.'
  },
  language: {
    label: 'Language'
  },
  sidebar: {
    homeLabel: 'Bon Mot home',
    sectionLabel: 'YOUR SPACE',
    mainNavigation: 'Main navigation',
    practiceRoom: 'Practice room',
    grammarLibrary: 'Grammar library',
    vocabulary: 'Vocabulary',
    streakTitle: 'Petit à petit',
    streakText: 'A little every day.',
    greeting: 'Bonjour!',
    learningSpace: 'Your learning space',
    collapseLabel: 'Collapse sidebar',
    expandLabel: 'Expand sidebar'
  },
  home: {
    breadcrumbSection: 'YOUR SPACE',
    breadcrumbPage: 'PRACTICE ROOM',
    dailyNote: 'A fresh start, every day',
    eyebrow: 'VOTRE ATELIER DE FRANÇAIS',
    titleLead: 'Make French',
    titleEmphasis: 'second nature.',
    description: 'Pick a French grammar topic and practice it with a short game.',
    browseTopics: 'Browse topics',
    heroLabel: 'French practice illustration',
    chooseLead: 'Choose a',
    chooseEmphasis: 'topic.',
    categoriesLabel: 'Topic categories',
    topicCount: (count) => `${count} ${count === 1 ? 'game' : 'games'}`,
    footerMade: 'Made for the love of',
    footerEmphasis: 'les mots.',
    footerProgress: 'Your progress, at your pace'
  },
  topic: {
    noGamesLead: 'No games available yet.',
    noGamesEmphasis: 'Check back soon!',
    chooseLead: 'Choose a',
    chooseEmphasis: 'game.'
  },
  library: {
    breadcrumbPage: 'GRAMMAR LIBRARY',
    eyebrow: 'REFERENCE · A1–B1',
    titleLead: 'Grammar',
    titleEmphasis: 'library.',
    lead: 'Short, calm explanations of the points you practice in the games. Read a note, look at an example, then try it yourself.',
    sectionLead: 'Browse the',
    sectionEmphasis: 'reference.',
    openEntry: (title) => `Open the ${title} reference`,
    practiceLabel: (title) => `Practice ${title}`,
    readLabel: 'Read the reference',
    detail: {
      patternLabel: 'Pattern',
      pointsLabel: 'Key points',
      exampleLabel: 'In use',
      tipLabel: 'Remember',
      practiceLead: 'Ready to put it into practice? Play the matching game for this topic.',
      practiceCta: (title) => `Practice ${title}`,
      backToLibrary: 'Back to the grammar library'
    },
    entries: {
      'passe-compose': {
        title: 'Passé composé',
        summary: 'The completed past: avoir or être in the present, followed by a past participle.',
        example: 'Hier, j’ai fini mon livre.',
        exampleTranslation: 'Yesterday I finished my book.',
        level: 'A2',
        pattern: 'subject + avoir / être + past participle',
        points: [
          'Most verbs use avoir: j’ai fini, tu as mangé.',
          'Movement and reflexive verbs use être, and the participle agrees: elle est allée, nous nous sommes levés.',
          'The participle of -er verbs ends in -é: parler → parlé.'
        ],
        tip: 'Ask who is doing the action and whether the verb is one of the être verbs before you build the sentence.'
      },
      imparfait: {
        title: 'Imparfait',
        summary: 'The background past: habits, descriptions, and actions that used to happen.',
        example: 'Quand j’étais petit, je lisais chaque soir.',
        exampleTranslation: 'When I was little, I read every evening.',
        level: 'A2',
        pattern: 'nous present stem + -ais, -ais, -ait, -ions, -iez, -aient',
        points: [
          'Use it for habits in the past: je lisais chaque soir.',
          'Use it to describe the background of a story: il faisait beau.',
          'The only exception is être: j’étais, tu étais, il était.'
        ],
        tip: 'Think of the imparfait as the setting; the passé composé is what happened in it.'
      },
      'past-tense-mix': {
        title: 'Passé composé vs. imparfait',
        summary: 'Choose the tense by asking whether the action is a completed event or the scene around it.',
        example: 'Je lisais quand le téléphone a sonné.',
        exampleTranslation: 'I was reading when the phone rang.',
        level: 'B1',
        pattern: 'background in imparfait + event in passé composé',
        points: [
          'Use the imparfait for what was going on or used to happen.',
          'Use the passé composé for the completed action that moved the story forward.',
          'Words like quand, soudain, and tout à coup often point to the completed event.'
        ],
        tip: 'Ask: is this the scene or the event? The scene takes the imparfait.'
      },
      'present-tense': {
        title: 'Present tense',
        summary: 'Regular and common irregular verbs for things happening now, habits, and general truths.',
        example: 'Nous prenons le café chaque matin.',
        exampleTranslation: 'We have coffee every morning.',
        level: 'A1',
        pattern: 'subject + present-tense verb',
        points: [
          'Regular -er verbs drop -er and add -e, -es, -e, -ons, -ez, -ent.',
          'Use the present for what is happening now, habits, and general truths.',
          'Common irregulars: être, avoir, aller, faire, prendre.'
        ],
        tip: 'The -ent ending in ils parlent is silent; listen for the stem instead.'
      },
      agreement: {
        title: 'Adjective agreement',
        summary: 'Adjectives follow the noun’s gender and number, with a few irregular forms to learn.',
        example: 'Une petite maison, des jardins fleuris.',
        exampleTranslation: 'A little house, flowering gardens.',
        level: 'A1',
        pattern: 'noun + adjective (same gender and number)',
        points: [
          'Most adjectives add -e for feminine and -s for plural: petite, petits, petites.',
          'Adjectives ending in -e stay the same in the feminine: un livre utile, une idée utile.',
          'Some irregular forms: beau/belle, vieux/vieille, blanc/blanche.'
        ],
        tip: 'Find the noun first, then match the adjective to its gender and number.'
      },
      pronouns: {
        title: 'Pronouns',
        summary: 'Replace people and things with direct, indirect, and stressed pronouns.',
        example: 'Je le vois demain.',
        exampleTranslation: 'I see him tomorrow.',
        level: 'A2',
        pattern: 'subject + pronoun + verb',
        points: [
          'Direct objects (le, la, les) replace the thing being acted on: je le vois.',
          'Indirect objects (lui, leur) replace à + person: je lui parle.',
          'Stressed pronouns (moi, toi, lui, elle, nous, vous, eux, elles) follow a preposition or stand alone.'
        ],
        tip: 'Ask the verb “who or what?” for a direct object, and “to whom?” for an indirect one.'
      }
    }
  },
  vocabulary: {
    breadcrumbPage: 'VOCABULARY',
    eyebrow: 'WORD BANK · A1–B1',
    titleLead: 'Vocabulary',
    titleEmphasis: 'library.',
    lead: 'Collect the words you need for everyday French. Browse a theme, then practice it in the games.',
    sectionLead: 'Choose a',
    sectionEmphasis: 'theme.',
    openCategory: (title) => `Open ${title}`,
    emptyTitle: 'Words are on their way.',
    emptyText: 'This vocabulary category is empty for now. Come back soon for new word lists and practice.',
    backToVocabulary: 'Back to vocabulary',
    categories: {
      'everyday-life': {
        title: 'Everyday life',
        description: 'Useful words for routines, errands, and the little moments of the day.'
      },
      'food-and-drink': {
        title: 'Food & drink',
        description: 'Order, cook, and talk about what is on the table.'
      },
      travel: {
        title: 'Travel',
        description: 'Get around, ask for directions, and make the most of a trip.'
      },
      'home-and-family': {
        title: 'Home & family',
        description: 'Words for the people and places that feel close.'
      },
      'work-and-study': {
        title: 'Work & study',
        description: 'Talk about projects, schedules, and learning.'
      },
      'nature-and-weather': {
        title: 'Nature & weather',
        description: 'Describe the sky, the seasons, and the world outside.'
      }
    }
  },
  placeholder: {
    panelTitle: 'Your game goes here.',
    panelText: 'This is a blank page template for a future minigame.'
  },
  notFound: {
    topic: "We couldn't find that topic.",
    practice: "We couldn't find that practice.",
    vocabulary: "We couldn't find that vocabulary category.",
    libraryEntry: "We couldn't find that reference entry.",
    back: 'Back to the practice room',
    backVocabulary: 'Back to vocabulary',
    backLibrary: 'Back to the grammar library'
  },
  catalog: {
    categories: {
      all: 'All topics',
      pastTenses: 'Past tenses',
      verbForms: 'Verb forms',
      grammar: 'Grammar'
    },
    topics: {
      'passe-compose': {
        title: 'Passé composé',
        description: 'Talk about completed actions with avoir, être, and past participles.'
      },
      imparfait: {
        title: 'Imparfait',
        description: 'Describe past habits and set the scene for a story.'
      },
      'past-tense-mix': {
        title: 'Passé composé vs. imparfait',
        description: 'Choose between the two past tenses as a story unfolds.'
      },
      'present-tense': {
        title: 'Present tense',
        description: 'Practice conjugating everyday French verbs in the present.'
      },
      agreement: {
        title: 'Adjective agreement',
        description: 'Match adjectives to their nouns in gender and number.'
      },
      pronouns: {
        title: 'Pronouns',
        description: 'Use pronouns to replace nouns and avoid repetition.'
      }
    },
    games: {
      'passe-compose': {
        title: 'The passé composé',
        description: 'Piece together yesterday with avoir, être, and a past participle.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-match': {
        title: 'Fill in yesterday',
        description: 'Drag each passé composé verb into the sentence where it belongs.',
        level: 'A2 · 4 MIN'
      }
    }
  },
  common: {
    breadcrumb: 'Breadcrumb',
    practiceRoom: 'PRACTICE ROOM',
    seeHowItWent: 'See how it went',
    check: 'Check',
    checkAgain: 'Check again',
    practiceAgain: 'Practice again',
    backToTopic: (topic) => `Back to ${topic}`,
    backLink: (topic) => `← Back to ${topic}`,
    newBadge: 'New',
    openCard: (title, isNew) => `Open ${title}${isNew ? ', New' : ''}`,
    results: {
      firstTry: 'First try',
      withHint: 'With a hint',
      toReview: 'To review'
    }
  },
  passeCompose: {
    eyebrow: 'PAST TENSES · A2',
    titleLead: 'The',
    titleEmphasis: 'passé composé',
    lead: 'Piece together yesterday. Each sentence is missing its verb: choose the subject with the right helper, avoir or être, then the past participle that fits.',
    steps: {
      read: 'Read the English sentence.',
      fill: 'Tap two tiles to fill the blanks, in order.',
      check: 'Check it. A wrong answer earns a hint and a second try.'
    },
    start: (count) => `Start · ${count} ${count === 1 ? 'sentence' : 'sentences'}`,
    progress: (index, total) => `Sentence ${index} of ${total}`,
    promptLabel: 'In French, please',
    subjectHelper: 'subject + helper',
    pastParticiple: 'past participle',
    blank: (position, label) => `Blank ${position}: ${label}`,
    removeTile: (tile) => `Remove ${tile}`,
    wordTiles: 'Word tiles',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Change a tile and check again.',
    correctLabel: '✓ Très bien!',
    revealedLabel: "Here's the sentence:",
    fallbackHint: 'Start with the subject and its helper verb, then add the past participle.',
    nextSentence: 'Next sentence',
    doneEyebrow: 'PRACTICE COMPLETE',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `You built ${total} ${total === 1 ? 'sentence' : 'sentences'}: ${first} on the first try${second > 0 ? `, ${second} after a hint` : ''}. Here they are, all together.`
  },
  passeComposeMatch: {
    eyebrow: 'PAST TENSES · A2',
    titleLead: 'Fill in',
    titleEmphasis: 'yesterday',
    lead: 'A handful of sentences are missing their verbs, and a handful of verbs in the passé composé are waiting to be placed. A couple of them are wrong on purpose.',
    steps: {
      drag: 'Drag each verb into the sentence where it belongs. You can also tap a verb, then tap a blank.',
      change: 'Change your mind freely: drag a placed verb to another blank, or back to the bank.',
      check: 'Check when every blank is full. Misses earn a hint and a second try.'
    },
    start: (count) => `Start · ${count} ${count === 1 ? 'sentence' : 'sentences'}`,
    bankLeft: (count) => `Verb bank · ${count} left`,
    selected: (tile) => `Now tap a blank for ${tile}.`,
    bankInstruction: 'Drag a verb, or tap it, then a blank.',
    bankLabel: 'Verb bank',
    bankEmpty: 'Every verb has found a place.',
    blankWithTile: (tile, position) => `${tile}, blank ${position}`,
    blank: (position) => `Blank ${position}`,
    tryAgain: 'try again',
    dropHere: 'drop here',
    hintLabel: 'Hint:',
    answerShown: 'Answer shown:',
    inPlace: (count) => `✳ ${count} in place.`,
    needsLook: (count) => `${count} ${count === 1 ? 'needs' : 'need'} another look; the hints are under each sentence.`,
    keepGoing: 'Fill the remaining blanks and check again.',
    allComplete: '✓ All sentences complete.',
    allCompleteDetail: 'Every verb is where it belongs.',
    doneEyebrow: 'PRACTICE COMPLETE',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `You placed ${total} ${total === 1 ? 'verb' : 'verbs'}: ${first} on the first try${second > 0 ? `, ${second} after a hint` : ''}. Here are the sentences, all together.`
  }
};
