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
      theoryLabel: 'Full reference',
      practiceLead: 'Ready to put it into practice? Explore the games for this topic.',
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
          'Most verbs take avoir. A limited set of movement and change-of-state verbs, plus all pronominal verbs, take être.',
          'With être, the participle agrees with the subject. With avoir, it agrees only with a direct object placed before the verb.',
          'Regular participles end in -é, -i, or -u; irregular participles must be memorised.'
        ],
        tip: 'Ask who or what is doing the action and whether the verb is one of the être verbs, then check the subject or a preceding object for agreement.',
        theory: [
          {
            id: 't01',
            title: 'What the passé composé is',
            blocks: [
              { type: 'paragraph', text: 'The passé composé is the usual way to talk about completed past events in everyday French. It has two parts:' },
              { type: 'paragraph', text: 'auxiliary (avoir or être, in the present) + past participle' },
              { type: 'paragraph', text: 'One French form can match several English ones:' },
              {
                type: 'table',
                headers: ['French', 'Possible English'],
                rows: [['J’ai fini.', 'I finished. / I have finished. / I did finish.']]
              }
            ]
          },
          {
            id: 't02',
            title: 'Regular past participles',
            blocks: [
              {
                type: 'table',
                headers: ['Infinitive ending', 'Participle ending', 'Example'],
                rows: [
                  ['-er', '-é', 'chanter → chanté (sung)'],
                  ['-ir', '-i', 'dormir → dormi (slept)'],
                  ['-re', '-u', 'répondre → répondu (answered)']
                ]
              }
            ]
          },
          {
            id: 't03',
            title: 'Conjugating with avoir',
            blocks: [
              { type: 'paragraph', text: 'Most verbs take avoir.' },
              {
                type: 'table',
                headers: ['Subject', 'avoir', 'Example with regarder'],
                rows: [
                  ['je', 'ai', 'j’ai regardé'],
                  ['tu', 'as', 'tu as regardé'],
                  ['il / elle / on', 'a', 'il a regardé'],
                  ['nous', 'avons', 'nous avons regardé'],
                  ['vous', 'avez', 'vous avez regardé'],
                  ['ils / elles', 'ont', 'ils ont regardé']
                ]
              },
              { type: 'paragraph', text: 'With avoir, the participle does not agree with the subject: elle a chanté, ils ont chanté.' },
              { type: 'heading', text: 'Agreement with a preceding direct object' },
              { type: 'paragraph', text: 'The participle agrees in gender and number with the direct object only if that object comes before the verb.' },
              {
                type: 'table',
                headers: ['Object after the verb (no agreement)', 'Object before the verb (agreement)'],
                rows: [
                  ['J’ai acheté une robe.', 'Je l’ai achetée.'],
                  ['Tu as écrit les cartes.', 'Les cartes que tu as écrites.']
                ]
              },
              {
                type: 'table',
                headers: ['Direct object', 'Added to participle'],
                rows: [
                  ['masculine singular', 'nothing'],
                  ['feminine singular', '-e'],
                  ['masculine plural', '-s (nothing if it already ends in -s)'],
                  ['feminine plural', '-es']
                ]
              }
            ]
          },
          {
            id: 't04',
            title: 'Irregular past participles',
            blocks: [
              { type: 'paragraph', text: 'These must be memorised.' },
              {
                type: 'table',
                headers: ['Infinitive', 'Meaning', 'Past participle'],
                rows: [
                  ['avoir', 'to have', 'eu'],
                  ['être', 'to be', 'été'],
                  ['faire', 'to do, make', 'fait'],
                  ['dire', 'to say', 'dit'],
                  ['écrire', 'to write', 'écrit'],
                  ['conduire', 'to drive', 'conduit'],
                  ['mettre', 'to put', 'mis'],
                  ['prendre', 'to take', 'pris'],
                  ['apprendre', 'to learn', 'appris'],
                  ['comprendre', 'to understand', 'compris'],
                  ['boire', 'to drink', 'bu'],
                  ['lire', 'to read', 'lu'],
                  ['voir', 'to see', 'vu'],
                  ['savoir', 'to know', 'su'],
                  ['pouvoir', 'to be able to', 'pu'],
                  ['vouloir', 'to want', 'voulu'],
                  ['devoir', 'to have to', 'dû'],
                  ['falloir', 'to be necessary', 'fallu'],
                  ['pleuvoir', 'to rain', 'plu'],
                  ['plaire', 'to please', 'plu'],
                  ['recevoir', 'to receive', 'reçu'],
                  ['vivre', 'to live', 'vécu'],
                  ['suivre', 'to follow', 'suivi'],
                  ['rire', 'to laugh', 'ri'],
                  ['ouvrir', 'to open', 'ouvert'],
                  ['offrir', 'to offer', 'offert'],
                  ['peindre', 'to paint', 'peint'],
                  ['craindre', 'to fear', 'craint'],
                  ['acquérir', 'to acquire', 'acquis'],
                  ['naître', 'to be born', 'né'],
                  ['mourir', 'to die', 'mort']
                ]
              }
            ]
          },
          {
            id: 't05',
            title: 'Conjugating with être',
            blocks: [
              { type: 'paragraph', text: 'A limited set of verbs, many describing movement or a change of state, take être. All pronominal verbs do too (see T07).' },
              {
                type: 'table',
                headers: ['Verb', 'Meaning', 'Past participle'],
                rows: [
                  ['aller', 'to go', 'allé'],
                  ['venir', 'to come', 'venu'],
                  ['arriver', 'to arrive', 'arrivé'],
                  ['partir', 'to leave', 'parti'],
                  ['entrer', 'to enter', 'entré'],
                  ['sortir', 'to go out', 'sorti'],
                  ['monter', 'to go up', 'monté'],
                  ['descendre', 'to go down', 'descendu'],
                  ['naître', 'to be born', 'né'],
                  ['mourir', 'to die', 'mort'],
                  ['rester', 'to stay', 'resté'],
                  ['tomber', 'to fall', 'tombé'],
                  ['rentrer', 'to go home', 'rentré'],
                  ['retourner', 'to go back', 'retourné'],
                  ['revenir', 'to come back', 'revenu'],
                  ['devenir', 'to become', 'devenu']
                ]
              },
              { type: 'paragraph', text: 'The participle agrees with the subject:' },
              {
                type: 'table',
                headers: ['Subject', 'Example'],
                rows: [
                  ['masculine singular', 'Paul est parti.'],
                  ['feminine singular', 'Julie est partie.'],
                  ['masculine or mixed plural', 'Paul et Julie sont partis.'],
                  ['feminine plural', 'Julie et Anne sont parties.']
                ]
              }
            ]
          },
          {
            id: 't06',
            title: 'Verbs that can take avoir or être',
            blocks: [
              { type: 'paragraph', text: 'sortir, rentrer, monter, descendre, retourner and passer take avoir when they have a direct object. The meaning changes, and the avoir agreement rule applies.' },
              {
                type: 'table',
                headers: ['Verb', 'With être (no direct object)', 'With avoir (direct object)'],
                rows: [
                  ['sortir', 'Elle est sortie. (She went out.)', 'Elle a sorti le chien. (She took the dog out.)'],
                  ['rentrer', 'Il est rentré tard. (He got home late.)', 'Il a rentré les chaises. (He brought the chairs in.)'],
                  ['monter', 'Nous sommes montés. (We went up.)', 'Nous avons monté les valises. (We took the suitcases up.)'],
                  ['descendre', 'Ils sont descendus. (They went down.)', 'Ils ont descendu la poubelle. (They took the bin down.)'],
                  ['retourner', 'Je suis retourné à Lyon. (I went back to Lyon.)', 'J’ai retourné la crêpe. (I flipped the crêpe.)'],
                  ['passer', 'Elle est passée chez moi. (She dropped by my place.)', 'Elle a passé un mois à Nice. (She spent a month in Nice.)']
                ]
              }
            ]
          },
          {
            id: 't07',
            title: 'Pronominal verbs',
            blocks: [
              { type: 'paragraph', text: 'Pronominal verbs always take être. The pronoun goes before the auxiliary.' },
              {
                type: 'table',
                headers: ['Subject', 'se lever (to get up)'],
                rows: [
                  ['je', 'me suis levé(e)'],
                  ['tu', 't’es levé(e)'],
                  ['il / elle', 's’est levé / levée'],
                  ['nous', 'nous sommes levé(e)s'],
                  ['vous', 'vous êtes levé(e)(s)'],
                  ['ils / elles', 'se sont levés / levées']
                ]
              },
              { type: 'heading', text: 'Agreement' },
              {
                type: 'table',
                headers: ['Case', 'Agreement', 'Example'],
                rows: [
                  ['Pronoun is the direct object, or the verb exists mainly in pronominal form', 'Yes, with the subject', 'Elle s’est levée. Elles se sont souvenues de moi.'],
                  ['A direct object follows the verb', 'No', 'Elle s’est lavé les mains.'],
                  ['Pronoun is an indirect object (se parler, se téléphoner, s’écrire)', 'No', 'Ils se sont parlé.'],
                  ['se faire + infinitive', 'No', 'Elle s’est fait couper les cheveux.']
                ]
              },
              { type: 'paragraph', text: 'Reciprocal verbs follow the same rule: ils se sont vus (voir quelqu’un), but ils se sont téléphoné (téléphoner à quelqu’un).' }
            ]
          },
          {
            id: 't08',
            title: 'Negatives',
            blocks: [
              { type: 'paragraph', text: 'ne / n’ and pas surround the auxiliary. With pronominal verbs, ne comes before the pronoun.' },
              {
                type: 'examples',
                items: [
                  { french: 'Je n’ai pas compris.', translation: 'I didn’t understand.' },
                  { french: 'Elle n’est pas venue.', translation: 'She didn’t come.' },
                  { french: 'Nous ne nous sommes pas levés tôt.', translation: 'We didn’t get up early.' }
                ]
              }
            ]
          },
          {
            id: 't09',
            title: 'Questions',
            blocks: [
              {
                type: 'table',
                headers: ['Method', 'With avoir or être', 'With a pronominal verb'],
                rows: [
                  ['Intonation', 'Tu as mangé ?', 'Tu t’es reposé ?'],
                  ['Est-ce que', 'Est-ce que tu as mangé ?', 'Est-ce que tu t’es reposé ?'],
                  ['Inversion', 'As-tu mangé ?', 'T’es-tu reposé ?']
                ]
              }
            ]
          },
          {
            id: 'cinema',
            title: 'Vocabulary: at the cinema',
            blocks: [
              {
                type: 'table',
                headers: ['French', 'English'],
                rows: [
                  ['un film', 'a film'],
                  ['une séance', 'a showing'],
                  ['un billet', 'a ticket'],
                  ['un écran', 'a screen'],
                  ['le réalisateur, la réalisatrice', 'director'],
                  ['l’acteur, l’actrice', 'actor, actress'],
                  ['le scénario', 'script'],
                  ['la bande-annonce', 'trailer'],
                  ['en version originale', 'in the original language'],
                  ['les sous-titres (m.)', 'subtitles']
                ]
              }
            ]
          }
        ]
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
      },
      'passe-compose-fill': {
        title: 'Complete the verb',
        description: 'Type the auxiliary and past participle to complete each sentence.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-choice': {
        title: 'Avoir or être?',
        description: 'Choose the right auxiliary form in sentences that can take either.',
        level: 'A2 · 3 MIN'
      },
      'passe-compose-translate': {
        title: 'Translate yesterday',
        description: 'Turn everyday English sentences into the French passé composé.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-halves': {
        title: 'Match the halves',
        description: 'Pair each passé composé verb with the half that completes it.',
        level: 'A2 · 3 MIN'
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
  },
  passeComposeFill: {
    eyebrow: 'PAST TENSES · A2',
    titleLead: 'Complete',
    titleEmphasis: 'the verb',
    lead: 'Each sentence is missing its passé composé verb. Read the French prompt, check the infinitive in brackets, then type the auxiliary and past participle in the blank.',
    steps: {
      read: 'Read the sentence and the infinitive in brackets.',
      type: 'Type the passé composé form in the blank.',
      check: 'Check it. A wrong answer earns a hint and a second try.'
    },
    start: (count) => `Start · ${count} ${count === 1 ? 'sentence' : 'sentences'}`,
    progress: (index, total) => `Sentence ${index} of ${total}`,
    promptLabel: 'Put the verb in the passé composé',
    answerLabel: (position) => `Passé composé for sentence ${position}`,
    placeholder: 'Passé composé form',
    inversionNote: 'Use inversion for this question.',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Change your answer and check again.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Here’s the sentence:',
    fallbackHint: 'Choose the auxiliary, then build the past participle and check any agreement.',
    nextSentence: 'Next sentence',
    doneEyebrow: 'PRACTICE COMPLETE',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `You completed ${total} ${total === 1 ? 'sentence' : 'sentences'}: ${first} on the first try${second > 0 ? `, ${second} after a hint` : ''}. Here they are, all together.`,
    hints: {
      avoirEr: 'Regular -er verb with avoir: choose the present form of avoir and keep the participle ending in -é. With avoir, it does not agree with the subject.',
      avoirIrRe: 'Regular -ir or -re verb with avoir: choose the present form of avoir and the regular participle (-i or -u). With avoir, it does not agree with the subject.',
      irregularParticiple: 'Irregular participle: check the T04 list in the library, then add the present form of avoir. With avoir, the participle does not agree with the subject.',
      avoirNegation: 'Negation surrounds the auxiliary: ne / n’ + avoir + pas + past participle. The participle itself does not change for the subject.',
      etreAgreement: 'This verb takes être. Choose the present form of être, then make the participle agree with the subject in gender and number.',
      etreInversion: 'Use inversion with être: auxiliary + hyphen + subject pronoun. Then make the participle agree with the subject.',
      pronominalAgreement: 'Pronominal verbs take être, with the reflexive pronoun before the auxiliary. Here the pronoun is the direct object, so the participle agrees with the subject.',
      pronominalNoAgreement: 'Pronominal verbs take être, with the reflexive pronoun before the auxiliary. Here the pronoun is indirect or a direct object follows, so the participle does not agree.',
      pronominalNegation: 'With a pronominal verb, ne / n’ goes before the reflexive pronoun and pas after the auxiliary. The pronoun is the direct object, so the participle agrees.'
    }
  },
  passeComposeTranslate: {
    eyebrow: 'PAST TENSES · A2',
    titleLead: 'Translate',
    titleEmphasis: 'yesterday',
    lead: 'Read the English sentence and type its French translation. Use the passé composé, watch the auxiliary, and check agreement with être and pronominal verbs.',
    steps: {
      read: 'Read the English sentence and note who is acting.',
      type: 'Type the full French sentence in the passé composé.',
      check: 'Check it. A wrong answer earns a hint and a second try.'
    },
    start: (count) => `Start · ${count} ${count === 1 ? 'sentence' : 'sentences'}`,
    progress: (index, total) => `Sentence ${index} of ${total}`,
    promptLabel: 'In French, please',
    answerLabel: (position) => `French translation for sentence ${position}`,
    placeholder: 'Write in French…',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Adjust your sentence and check again.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Here’s a correct translation:',
    fallbackHint: 'Choose the auxiliary, build the past participle, then check agreement.',
    nextSentence: 'Next sentence',
    doneEyebrow: 'PRACTICE COMPLETE',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `You translated ${total} ${total === 1 ? 'sentence' : 'sentences'}: ${first} on the first try${second > 0 ? `, ${second} after a hint` : ''}. Here they are, all together.`,
    hints: {
      avoirRegular: 'Use avoir in the present and the past participle. With avoir, the participle does not agree with the subject.',
      avoirIrregular: 'Use avoir in the present, then check the irregular participle list in the library. No agreement with the subject.',
      avoirAfterObject: 'Use avoir in the present. The direct object follows the verb, so the participle does not agree with the subject.',
      etreAgreement: 'This verb takes être in the present. Make the participle agree with the subject in gender and number.',
      pronominalAgreement: 'Pronominal verb: reflexive pronoun + être, and the participle agrees with the subject when the pronoun is the direct object.',
      pronominalNoAgreement: 'Pronominal verb: the reflexive pronoun is indirect, or a direct object follows, so the participle does not agree.',
      negationEtre: 'Place ne … pas around the auxiliary. With être, the participle agrees with the subject.'
    }
  },
  passeComposeChoice: {
    eyebrow: 'PAST TENSES · A2',
    titleLead: 'Avoir or',
    titleEmphasis: 'être?',
    lead: 'Some verbs can take avoir or être depending on the sentence. Read the line, look for a direct object, and choose the form that fits.',
    steps: {
      read: 'Read the sentence and look for a direct object.',
      choose: 'Choose the form with avoir or être.',
      check: 'Check it. A wrong answer earns a hint and a second try.'
    },
    start: (count) => `Start · ${count} ${count === 1 ? 'sentence' : 'sentences'}`,
    progress: (index, total) => `Sentence ${index} of ${total}`,
    promptLabel: 'Which form completes the sentence?',
    optionGroup: 'Answer options',
    optionLabel: (sentence, option) => `${option} for ${sentence}`,
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Choose again and check a second time.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Here’s the sentence:',
    fallbackHint: 'Look for a direct object: with one, use avoir; without one, the verb takes être and agrees.',
    nextSentence: 'Next sentence',
    doneEyebrow: 'PRACTICE COMPLETE',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `You chose ${total} ${total === 1 ? 'form' : 'forms'}: ${first} on the first try${second > 0 ? `, ${second} after a hint` : ''}. Here are the sentences, all together.`,
    hints: {
      avoirDirectObject: 'The verb has a direct object here, so it takes avoir. With avoir, the participle does not agree with the subject.',
      etreNoObject: 'There is no direct object; the verb describes movement or a change of place, so it takes être and agrees with the subject.'
    }
  },
  passeComposeHalves: {
    eyebrow: 'PAST TENSES · A2',
    titleLead: 'Match',
    titleEmphasis: 'the halves',
    lead: 'Five passé composé beginnings are waiting for their endings. Choose a half from the bank, then tap the sentence it completes.',
    steps: {
      choose: 'Tap a half in the bank, then tap its sentence. Tap a placed half to take it back.',
      change: 'Change your mind freely by moving a half to another sentence.',
      check: 'Check when every sentence is complete. A miss earns a hint and a second try.'
    },
    start: (count) => `Start · ${count} ${count === 1 ? 'sentence' : 'sentences'}`,
    bankLeft: (count) => `Half bank · ${count} left`,
    selected: (tile) => `Now tap a sentence for “${tile}”.`,
    bankInstruction: 'Tap a half, then its sentence.',
    bankLabel: 'Half bank',
    bankEmpty: 'Every half has found its sentence.',
    blankWithTile: (tile, position) => `${tile}, sentence ${position}`,
    blank: (position) => `Ending for sentence ${position}`,
    tryAgain: 'try again',
    dropHere: 'choose a half',
    hintLabel: 'Hint:',
    answerShown: 'Answer shown:',
    inPlace: (count) => `✳ ${count} in place.`,
    needsLook: (count) => `${count} ${count === 1 ? 'needs' : 'need'} another look; the hints are under each sentence.`,
    keepGoing: 'Fill the remaining blanks and check again.',
    allComplete: '✓ All sentences complete.',
    allCompleteDetail: 'Every half is where it belongs.',
    doneEyebrow: 'PRACTICE COMPLETE',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `You matched ${total} ${total === 1 ? 'sentence' : 'sentences'}: ${first} on the first try${second > 0 ? `, ${second} after a hint` : ''}. Here they are, all together.`,
    hints: {
      boire: 'Boire (to drink) pairs with what is in your glass.',
      ecrire: 'Écrire (to write) pairs with something you send or read.',
      conduire: 'Conduire (to drive) pairs with a vehicle.',
      ouvrir: 'Ouvrir (to open) pairs with something that can be opened.',
      apprendre: 'Apprendre (to learn, to hear) pairs with news.'
    }
  }
};
