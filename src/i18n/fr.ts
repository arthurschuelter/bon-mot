import type { Messages } from './types';

export const fr: Messages = {
  meta: {
    title: 'Bon Mot — Pratiquez le français, un petit jeu à la fois',
    description: 'Un peu de grammaire française chaque jour, ça fait du bien. Découvrez des mini-jeux courts sur les temps du passé et plus encore.'
  },
  language: {
    label: 'Langue'
  },
  sidebar: {
    homeLabel: 'Accueil Bon Mot',
    sectionLabel: 'VOTRE ESPACE',
    mainNavigation: 'Navigation principale',
    practiceRoom: 'Salle de pratique',
    grammarLibrary: 'Bibliothèque de grammaire',
    vocabulary: 'Vocabulaire',
    streakTitle: 'Petit à petit',
    streakText: 'Un peu chaque jour.',
    greeting: 'Bonjour !',
    learningSpace: "Votre espace d'apprentissage",
    collapseLabel: 'Réduire la barre latérale',
    expandLabel: 'Développer la barre latérale'
  },
  home: {
    breadcrumbSection: 'VOTRE ESPACE',
    breadcrumbPage: 'SALLE DE PRATIQUE',
    dailyNote: 'Un nouveau départ, chaque jour',
    eyebrow: 'VOTRE ATELIER DE FRANÇAIS',
    titleLead: 'Faites du français',
    titleEmphasis: 'une seconde nature.',
    description: 'Choisissez un point de grammaire française et entraînez-vous avec un jeu court.',
    browseTopics: 'Parcourir les sujets',
    heroLabel: 'Illustration de pratique du français',
    chooseLead: 'Choisissez un',
    chooseEmphasis: 'sujet.',
    categoriesLabel: 'Catégories de sujets',
    topicCount: (count) => `${count} ${count === 1 ? 'jeu' : 'jeux'}`,
    footerMade: 'Fait par amour des',
    footerEmphasis: 'mots.',
    footerProgress: 'Votre progression, à votre rythme'
  },
  topic: {
    noGamesLead: 'Aucun jeu disponible pour le moment.',
    noGamesEmphasis: 'Revenez bientôt !',
    chooseLead: 'Choisissez un',
    chooseEmphasis: 'jeu.'
  },
  library: {
    breadcrumbPage: 'GRAMMAIRE',
    eyebrow: 'RÉFÉRENCE · A1–B1',
    titleLead: 'La bibliothèque',
    titleEmphasis: 'de grammaire.',
    lead: 'Des explications courtes et calmes sur les points que vous travaillez dans les jeux. Lisez une note, regardez un exemple, puis essayez.',
    sectionLead: 'Parcourez les',
    sectionEmphasis: 'fiches.',
    openEntry: (title) => `Ouvrir la fiche ${title}`,
    practiceLabel: (title) => `Pratiquer ${title}`,
    readLabel: 'Lire la fiche',
    detail: {
      patternLabel: 'Structure',
      pointsLabel: 'Points clés',
      exampleLabel: 'En contexte',
      tipLabel: 'À retenir',
      practiceLead: 'Prêt à mettre en pratique ? Lancez le jeu associé à ce point.',
      practiceCta: (title) => `Pratiquer ${title}`,
      backToLibrary: 'Retour à la bibliothèque de grammaire'
    },
    entries: {
      'passe-compose': {
        title: 'Passé composé',
        summary: 'Le passé accompli : avoir ou être au présent, suivi d’un participe passé.',
        example: 'Hier, j’ai fini mon livre.',
        exampleTranslation: 'Hier, j’ai terminé mon livre.',
        level: 'A2',
        pattern: 'sujet + avoir / être + participe passé',
        points: [
          'La plupart des verbes utilisent avoir : j’ai fini, tu as mangé.',
          'Les verbes de mouvement et les verbes pronominaux utilisent être, et le participe s’accorde : elle est allée, nous nous sommes levés.',
          'Le participe des verbes en -er se termine par -é : parler → parlé.'
        ],
        tip: 'Demandez-vous qui fait l’action et si le verbe prend être avant de construire la phrase.'
      },
      imparfait: {
        title: 'Imparfait',
        summary: 'Le passé du décor : habitudes, descriptions et actions qui se répétaient.',
        example: 'Quand j’étais petit, je lisais chaque soir.',
        exampleTranslation: 'Quand j’étais petit, je lisais chaque soir.',
        level: 'A2',
        pattern: 'radical de nous au présent + -ais, -ais, -ait, -ions, -iez, -aient',
        points: [
          'Employez-le pour les habitudes passées : je lisais chaque soir.',
          'Employez-le pour décrire le décor d’une histoire : il faisait beau.',
          'Seule exception : être → j’étais, tu étais, il était.'
        ],
        tip: 'Voyez l’imparfait comme le décor ; le passé composé est ce qui s’y passe.'
      },
      'past-tense-mix': {
        title: 'Passé composé vs. imparfait',
        summary: 'Choisissez le temps selon que l’action est un événement terminé ou le décor autour d’elle.',
        example: 'Je lisais quand le téléphone a sonné.',
        exampleTranslation: 'Je lisais quand le téléphone a sonné.',
        level: 'B1',
        pattern: 'décor à l’imparfait + événement au passé composé',
        points: [
          'L’imparfait sert à ce qui était en cours ou se répétait.',
          'Le passé composé sert à l’action achevée qui fait avancer le récit.',
          'Des mots comme quand, soudain ou tout à coup annoncent souvent l’événement achevé.'
        ],
        tip: 'Demandez-vous : est-ce le décor ou l’événement ? Le décor prend l’imparfait.'
      },
      'present-tense': {
        title: 'Présent',
        summary: 'Les verbes réguliers et les irréguliers courants pour le présent, les habitudes et les vérités générales.',
        example: 'Nous prenons le café chaque matin.',
        exampleTranslation: 'Nous prenons le café chaque matin.',
        level: 'A1',
        pattern: 'sujet + verbe au présent',
        points: [
          'Les verbes réguliers en -er perdent -er et prennent -e, -es, -e, -ons, -ez, -ent.',
          'Le présent sert à ce qui se passe maintenant, aux habitudes et aux vérités générales.',
          'Irréguliers fréquents : être, avoir, aller, faire, prendre.'
        ],
        tip: 'Le -ent de ils parlent ne se prononce pas ; écoutez plutôt le radical.'
      },
      agreement: {
        title: 'Accord des adjectifs',
        summary: 'L’adjectif s’accorde en genre et en nombre avec le nom, avec quelques formes irrégulières.',
        example: 'Une petite maison, des jardins fleuris.',
        exampleTranslation: 'Une petite maison, des jardins fleuris.',
        level: 'A1',
        pattern: 'nom + adjectif (même genre et même nombre)',
        points: [
          'La plupart des adjectifs ajoutent -e au féminin et -s au pluriel : petite, petits, petites.',
          'Les adjectifs en -e ne changent pas au féminin : un livre utile, une idée utile.',
          'Formes irrégulières : beau/belle, vieux/vieille, blanc/blanche.'
        ],
        tip: 'Repérez d’abord le nom, puis accordez l’adjectif en genre et en nombre.'
      },
      pronouns: {
        title: 'Pronoms',
        summary: 'Remplacez les personnes et les choses par des pronoms directs, indirects ou toniques.',
        example: 'Je le vois demain.',
        exampleTranslation: 'Je le vois demain.',
        level: 'A2',
        pattern: 'sujet + pronom + verbe',
        points: [
          'Les objets directs (le, la, les) remplacent la chose qui subit l’action : je le vois.',
          'Les objets indirects (lui, leur) remplacent à + personne : je lui parle.',
          'Les pronoms toniques (moi, toi, lui, elle, nous, vous, eux, elles) suivent une préposition ou s’emploient seuls.'
        ],
        tip: 'Demandez au verbe « qui ou quoi ? » pour l’objet direct, et « à qui ? » pour l’objet indirect.'
      }
    }
  },
  vocabulary: {
    breadcrumbPage: 'VOCABULAIRE',
    eyebrow: 'BANQUE DE MOTS · A1–B1',
    titleLead: 'La bibliothèque',
    titleEmphasis: 'de vocabulaire.',
    lead: 'Rassemblez les mots dont vous avez besoin pour le français du quotidien. Parcourez un thème, puis entraînez-vous dans les jeux.',
    sectionLead: 'Choisissez un',
    sectionEmphasis: 'thème.',
    openCategory: (title) => `Ouvrir ${title}`,
    emptyTitle: 'Les mots arrivent bientôt.',
    emptyText: 'Cette catégorie de vocabulaire est encore vide. Revenez bientôt pour de nouvelles listes et des exercices.',
    backToVocabulary: 'Retour au vocabulaire',
    categories: {
      'everyday-life': {
        title: 'Vie quotidienne',
        description: 'Des mots utiles pour les routines, les courses et les petits moments de la journée.'
      },
      'food-and-drink': {
        title: 'Nourriture et boissons',
        description: 'Commandez, cuisinez et parlez de ce qui est sur la table.'
      },
      travel: {
        title: 'Voyages',
        description: 'Déplacez-vous, demandez votre chemin et profitez du voyage.'
      },
      'home-and-family': {
        title: 'Maison et famille',
        description: 'Des mots pour les personnes et les lieux qui nous sont proches.'
      },
      'work-and-study': {
        title: 'Travail et études',
        description: 'Parlez de projets, d’horaires et d’apprentissage.'
      },
      'nature-and-weather': {
        title: 'Nature et météo',
        description: 'Décrivez le ciel, les saisons et le monde extérieur.'
      }
    }
  },
  placeholder: {
    panelTitle: 'Votre jeu prendra place ici.',
    panelText: 'Ceci est un modèle de page vierge pour un futur mini-jeu.'
  },
  notFound: {
    topic: "Nous n'avons pas trouvé ce sujet.",
    practice: "Nous n'avons pas trouvé cet exercice.",
    vocabulary: "Nous n'avons pas trouvé cette catégorie de vocabulaire.",
    libraryEntry: "Nous n'avons pas trouvé cette fiche de référence.",
    back: 'Retour à la salle de pratique',
    backVocabulary: 'Retour au vocabulaire',
    backLibrary: 'Retour à la bibliothèque de grammaire'
  },
  catalog: {
    categories: {
      all: 'Tous les sujets',
      pastTenses: 'Temps du passé',
      verbForms: 'Formes verbales',
      grammar: 'Grammaire'
    },
    topics: {
      'passe-compose': {
        title: 'Passé composé',
        description: "Parlez d'actions terminées avec avoir, être et les participes passés."
      },
      imparfait: {
        title: 'Imparfait',
        description: "Décrivez des habitudes passées et plantez le décor d'une histoire."
      },
      'past-tense-mix': {
        title: 'Passé composé vs. imparfait',
        description: "Choisissez entre les deux temps du passé au fil d'une histoire."
      },
      'present-tense': {
        title: 'Présent',
        description: 'Entraînez-vous à conjuguer des verbes français du quotidien au présent.'
      },
      agreement: {
        title: 'Accord des adjectifs',
        description: 'Accordez les adjectifs et les noms en genre et en nombre.'
      },
      pronouns: {
        title: 'Pronoms',
        description: 'Employez des pronoms pour remplacer les noms et éviter les répétitions.'
      }
    },
    games: {
      'passe-compose': {
        title: 'Le passé composé',
        description: 'Reconstituez hier avec avoir, être et un participe passé.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-match': {
        title: 'Complétez hier',
        description: 'Glissez chaque verbe au passé composé dans la phrase qui lui convient.',
        level: 'A2 · 4 MIN'
      }
    }
  },
  common: {
    breadcrumb: "Fil d'Ariane",
    practiceRoom: 'SALLE DE PRATIQUE',
    seeHowItWent: 'Voir le résultat',
    check: 'Vérifier',
    checkAgain: 'Vérifier encore',
    practiceAgain: 'Recommencer',
    backToTopic: (topic) => `Retour à ${topic}`,
    backLink: (topic) => `← Retour à ${topic}`,
    newBadge: 'Nouveau',
    openCard: (title, isNew) => `Ouvrir ${title}${isNew ? ', Nouveau' : ''}`,
    results: {
      firstTry: 'Du premier coup',
      withHint: 'Avec un indice',
      toReview: 'À revoir'
    }
  },
  passeCompose: {
    eyebrow: 'TEMPS DU PASSÉ · A2',
    titleLead: 'Le',
    titleEmphasis: 'passé composé',
    lead: "Reconstituez hier. Chaque phrase a perdu son verbe : choisissez le sujet avec le bon auxiliaire, avoir ou être, puis le participe passé qui convient.",
    steps: {
      read: 'Lisez la phrase en anglais.',
      fill: "Touchez deux tuiles pour remplir les blancs, dans l'ordre.",
      check: 'Vérifiez. Une erreur donne droit à un indice et à une seconde tentative.'
    },
    start: (count) => `Commencer · ${count} ${count === 1 ? 'phrase' : 'phrases'}`,
    progress: (index, total) => `Phrase ${index} sur ${total}`,
    promptLabel: "En français, s'il vous plaît",
    subjectHelper: 'sujet + auxiliaire',
    pastParticiple: 'participe passé',
    blank: (position, label) => `Blanc ${position} : ${label}`,
    removeTile: (tile) => `Retirer ${tile}`,
    wordTiles: 'Tuiles de mots',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Changez une tuile et vérifiez à nouveau.',
    correctLabel: '✓ Très bien !',
    revealedLabel: 'Voici la phrase :',
    fallbackHint: 'Commencez par le sujet et son auxiliaire, puis ajoutez le participe passé.',
    nextSentence: 'Phrase suivante',
    doneEyebrow: 'ENTRAÎNEMENT TERMINÉ',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Vous avez construit ${total} ${total === 1 ? 'phrase' : 'phrases'} : ${first} du premier coup${second > 0 ? `, ${second} après un indice` : ''}. Les voici toutes.`
  },
  passeComposeMatch: {
    eyebrow: 'TEMPS DU PASSÉ · A2',
    titleLead: 'Complétez',
    titleEmphasis: 'hier',
    lead: "Quelques phrases ont perdu leurs verbes, et quelques verbes au passé composé attendent d'être placés. Deux d'entre eux sont faux exprès.",
    steps: {
      drag: 'Glissez chaque verbe dans la phrase qui lui convient. Vous pouvez aussi toucher un verbe, puis un blanc.',
      change: "Changez d'avis librement : glissez un verbe placé vers un autre blanc, ou de retour dans la banque.",
      check: 'Vérifiez quand tous les blancs sont remplis. Chaque erreur donne un indice et une seconde tentative.'
    },
    start: (count) => `Commencer · ${count} ${count === 1 ? 'phrase' : 'phrases'}`,
    bankLeft: (count) => `Banque de verbes · ${count} restant${count === 1 ? '' : 's'}`,
    selected: (tile) => `Touchez maintenant un blanc pour ${tile}.`,
    bankInstruction: 'Glissez un verbe, ou touchez-le, puis un blanc.',
    bankLabel: 'Banque de verbes',
    bankEmpty: 'Chaque verbe a trouvé sa place.',
    blankWithTile: (tile, position) => `${tile}, blanc ${position}`,
    blank: (position) => `Blanc ${position}`,
    tryAgain: 'réessayez',
    dropHere: 'déposez ici',
    hintLabel: 'Indice :',
    answerShown: 'Réponse affichée :',
    inPlace: (count) => `✳ ${count} en place.`,
    needsLook: (count) => `${count} ${count === 1 ? 'demande' : 'demandent'} encore un effort ; les indices sont sous chaque phrase.`,
    keepGoing: 'Remplissez les blancs restants et vérifiez à nouveau.',
    allComplete: '✓ Toutes les phrases sont complètes.',
    allCompleteDetail: 'Chaque verbe est à sa place.',
    doneEyebrow: 'ENTRAÎNEMENT TERMINÉ',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Vous avez placé ${total} ${total === 1 ? 'verbe' : 'verbes'} : ${first} du premier coup${second > 0 ? `, ${second} après un indice` : ''}. Voici les phrases.`
  }
};
