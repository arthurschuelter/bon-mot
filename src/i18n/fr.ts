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
      theoryLabel: 'Référence complète',
      practiceLead: 'Prêt à mettre en pratique ? Explorez les jeux de ce point.',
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
          'La plupart des verbes prennent avoir. Une série limitée de verbes de mouvement ou de changement d’état, ainsi que tous les verbes pronominaux, prennent être.',
          'Avec être, le participe s’accorde avec le sujet. Avec avoir, il s’accorde seulement avec un objet direct placé avant le verbe.',
          'Les participes réguliers se terminent par -é, -i ou -u ; les participes irréguliers doivent être mémorisés.'
        ],
        tip: 'Demandez-vous qui fait l’action et si le verbe prend être, puis vérifiez l’accord avec le sujet ou avec un objet placé avant.',
        theory: [
          {
            id: 't01',
            title: 'Qu’est-ce que le passé composé ?',
            blocks: [
              { type: 'paragraph', text: 'Le passé composé est la façon habituelle de parler d’événements passés achevés dans le français de tous les jours. Il comporte deux parties :' },
              { type: 'paragraph', text: 'auxiliaire (avoir ou être, au présent) + participe passé' },
              { type: 'paragraph', text: 'Une forme française peut correspondre à plusieurs formes en anglais :' },
              {
                type: 'table',
                headers: ['En français', 'En anglais possible'],
                rows: [['J’ai fini.', 'I finished. / I have finished. / I did finish.']]
              }
            ]
          },
          {
            id: 't02',
            title: 'Participes passés réguliers',
            blocks: [
              {
                type: 'table',
                headers: ['Terminaison de l’infinitif', 'Terminaison du participe', 'Exemple'],
                rows: [
                  ['-er', '-é', 'chanter → chanté'],
                  ['-ir', '-i', 'dormir → dormi'],
                  ['-re', '-u', 'répondre → répondu']
                ]
              }
            ]
          },
          {
            id: 't03',
            title: 'Conjuguer avec avoir',
            blocks: [
              { type: 'paragraph', text: 'La plupart des verbes prennent avoir.' },
              {
                type: 'table',
                headers: ['Sujet', 'avoir', 'Exemple avec regarder'],
                rows: [
                  ['je', 'ai', 'j’ai regardé'],
                  ['tu', 'as', 'tu as regardé'],
                  ['il / elle / on', 'a', 'il a regardé'],
                  ['nous', 'avons', 'nous avons regardé'],
                  ['vous', 'avez', 'vous avez regardé'],
                  ['ils / elles', 'ont', 'ils ont regardé']
                ]
              },
              { type: 'paragraph', text: 'Avec avoir, le participe ne s’accorde pas avec le sujet : elle a chanté, ils ont chanté.' },
              { type: 'heading', text: 'Accord avec un objet direct placé avant' },
              { type: 'paragraph', text: 'Le participe s’accorde en genre et en nombre avec l’objet direct seulement si cet objet précède le verbe.' },
              {
                type: 'table',
                headers: ['Objet après le verbe (pas d’accord)', 'Objet avant le verbe (accord)'],
                rows: [
                  ['J’ai acheté une robe.', 'Je l’ai achetée.'],
                  ['Tu as écrit les cartes.', 'Les cartes que tu as écrites.']
                ]
              },
              {
                type: 'table',
                headers: ['Objet direct', 'Ajout au participe'],
                rows: [
                  ['masculin singulier', 'rien'],
                  ['féminin singulier', '-e'],
                  ['masculin pluriel', '-s (rien s’il se termine déjà par -s)'],
                  ['féminin pluriel', '-es']
                ]
              }
            ]
          },
          {
            id: 't04',
            title: 'Participes passés irréguliers',
            blocks: [
              { type: 'paragraph', text: 'Il faut les mémoriser.' },
              {
                type: 'table',
                headers: ['Infinitif', 'Sens', 'Participe passé'],
                rows: [
                  ['avoir', 'avoir', 'eu'],
                  ['être', 'être', 'été'],
                  ['faire', 'faire, fabriquer', 'fait'],
                  ['dire', 'dire', 'dit'],
                  ['écrire', 'écrire', 'écrit'],
                  ['conduire', 'conduire', 'conduit'],
                  ['mettre', 'mettre, poser', 'mis'],
                  ['prendre', 'prendre', 'pris'],
                  ['apprendre', 'apprendre', 'appris'],
                  ['comprendre', 'comprendre', 'compris'],
                  ['boire', 'boire', 'bu'],
                  ['lire', 'lire', 'lu'],
                  ['voir', 'voir', 'vu'],
                  ['savoir', 'savoir', 'su'],
                  ['pouvoir', 'pouvoir', 'pu'],
                  ['vouloir', 'vouloir', 'voulu'],
                  ['devoir', 'devoir', 'dû'],
                  ['falloir', 'falloir', 'fallu'],
                  ['pleuvoir', 'pleuvoir', 'plu'],
                  ['plaire', 'plaire', 'plu'],
                  ['recevoir', 'recevoir', 'reçu'],
                  ['vivre', 'vivre', 'vécu'],
                  ['suivre', 'suivre', 'suivi'],
                  ['rire', 'rire', 'ri'],
                  ['ouvrir', 'ouvrir', 'ouvert'],
                  ['offrir', 'offrir', 'offert'],
                  ['peindre', 'peindre', 'peint'],
                  ['craindre', 'craindre', 'craint'],
                  ['acquérir', 'acquérir', 'acquis'],
                  ['naître', 'naître', 'né'],
                  ['mourir', 'mourir', 'mort']
                ]
              }
            ]
          },
          {
            id: 't05',
            title: 'Conjuguer avec être',
            blocks: [
              { type: 'paragraph', text: 'Une série limitée de verbes, souvent liés au mouvement ou à un changement d’état, prennent être. Tous les verbes pronominaux aussi (voir T07).' },
              {
                type: 'table',
                headers: ['Verbe', 'Sens', 'Participe passé'],
                rows: [
                  ['aller', 'aller', 'allé'],
                  ['venir', 'venir', 'venu'],
                  ['arriver', 'arriver', 'arrivé'],
                  ['partir', 'partir', 'parti'],
                  ['entrer', 'entrer', 'entré'],
                  ['sortir', 'sortir', 'sorti'],
                  ['monter', 'monter', 'monté'],
                  ['descendre', 'descendre', 'descendu'],
                  ['naître', 'naître', 'né'],
                  ['mourir', 'mourir', 'mort'],
                  ['rester', 'rester', 'resté'],
                  ['tomber', 'tomber', 'tombé'],
                  ['rentrer', 'rentrer', 'rentré'],
                  ['retourner', 'retourner', 'retourné'],
                  ['revenir', 'revenir', 'revenu'],
                  ['devenir', 'devenir', 'devenu']
                ]
              },
              { type: 'paragraph', text: 'Le participe s’accorde avec le sujet :' },
              {
                type: 'table',
                headers: ['Sujet', 'Exemple'],
                rows: [
                  ['masculin singulier', 'Paul est parti.'],
                  ['féminin singulier', 'Julie est partie.'],
                  ['masculin ou pluriel mixte', 'Paul et Julie sont partis.'],
                  ['féminin pluriel', 'Julie et Anne sont parties.']
                ]
              }
            ]
          },
          {
            id: 't06',
            title: 'Verbes qui peuvent prendre avoir ou être',
            blocks: [
              { type: 'paragraph', text: 'sortir, rentrer, monter, descendre, retourner et passer prennent avoir quand ils ont un objet direct. Le sens change, et la règle d’accord avec avoir s’applique.' },
              {
                type: 'table',
                headers: ['Verbe', 'Avec être (sans objet direct)', 'Avec avoir (objet direct)'],
                rows: [
                  ['sortir', 'Elle est sortie.', 'Elle a sorti le chien.'],
                  ['rentrer', 'Il est rentré tard.', 'Il a rentré les chaises.'],
                  ['monter', 'Nous sommes montés.', 'Nous avons monté les valises.'],
                  ['descendre', 'Ils sont descendus.', 'Ils ont descendu la poubelle.'],
                  ['retourner', 'Je suis retourné à Lyon.', 'J’ai retourné la crêpe.'],
                  ['passer', 'Elle est passée chez moi.', 'Elle a passé un mois à Nice.']
                ]
              }
            ]
          },
          {
            id: 't07',
            title: 'Verbes pronominaux',
            blocks: [
              { type: 'paragraph', text: 'Les verbes pronominaux prennent toujours être. Le pronom se place avant l’auxiliaire.' },
              {
                type: 'table',
                headers: ['Sujet', 'se lever'],
                rows: [
                  ['je', 'me suis levé(e)'],
                  ['tu', 't’es levé(e)'],
                  ['il / elle', 's’est levé / levée'],
                  ['nous', 'nous sommes levé(e)s'],
                  ['vous', 'vous êtes levé(e)(s)'],
                  ['ils / elles', 'se sont levés / levées']
                ]
              },
              { type: 'heading', text: 'Accord' },
              {
                type: 'table',
                headers: ['Cas', 'Accord', 'Exemple'],
                rows: [
                  ['Le pronom est objet direct, ou le verbe existe surtout à la forme pronominale', 'Oui, avec le sujet', 'Elle s’est levée. Elles se sont souvenues de moi.'],
                  ['Un objet direct suit le verbe', 'Non', 'Elle s’est lavé les mains.'],
                  ['Le pronom est objet indirect (se parler, se téléphoner, s’écrire)', 'Non', 'Ils se sont parlé.'],
                  ['se faire + infinitif', 'Non', 'Elle s’est fait couper les cheveux.']
                ]
              },
              { type: 'paragraph', text: 'Les verbes réciproques suivent la même règle : ils se sont vus (voir quelqu’un), mais ils se sont téléphoné (téléphoner à quelqu’un).' }
            ]
          },
          {
            id: 't08',
            title: 'Négation',
            blocks: [
              { type: 'paragraph', text: 'ne / n’ et pas encadrent l’auxiliaire. Avec les verbes pronominaux, ne se place avant le pronom.' },
              {
                type: 'examples',
                items: [
                  { french: 'Je n’ai pas compris.', translation: 'Je n’ai pas compris.' },
                  { french: 'Elle n’est pas venue.', translation: 'Elle n’est pas venue.' },
                  { french: 'Nous ne nous sommes pas levés tôt.', translation: 'Nous ne nous sommes pas levés tôt.' }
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
                headers: ['Méthode', 'Avec avoir ou être', 'Avec un verbe pronominal'],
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
            title: 'Vocabulaire : au cinéma',
            blocks: [
              {
                type: 'table',
                headers: ['Français', 'Sens'],
                rows: [
                  ['un film', 'un film'],
                  ['une séance', 'une projection'],
                  ['un billet', 'un billet, un ticket'],
                  ['un écran', 'un écran'],
                  ['le réalisateur, la réalisatrice', 'la personne qui réalise le film'],
                  ['l’acteur, l’actrice', 'la personne qui joue un rôle'],
                  ['le scénario', 'l’histoire écrite du film'],
                  ['la bande-annonce', 'un extrait pour présenter le film'],
                  ['en version originale', 'dans la langue d’origine, sans doublage'],
                  ['les sous-titres (m.)', 'le texte traduit en bas de l’écran']
                ]
              }
            ]
          }
        ]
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
      },
      'passe-compose-fill': {
        title: 'Complétez le verbe',
        description: 'Tapez l’auxiliaire et le participe passé pour compléter chaque phrase.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-choice': {
        title: 'Avoir ou être ?',
        description: 'Choisissez la bonne forme de l’auxiliaire dans les phrases qui acceptent les deux.',
        level: 'A2 · 3 MIN'
      },
      'passe-compose-translate': {
        title: 'Traduisez hier',
        description: 'Transformez des phrases anglaises du quotidien au passé composé.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-halves': {
        title: 'Associez les moitiés',
        description: 'Réunissez chaque verbe au passé composé et la moitié qui complète la phrase.',
        level: 'A2 · 3 MIN'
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
  },
  passeComposeFill: {
    eyebrow: 'TEMPS DU PASSÉ · A2',
    titleLead: 'Complétez',
    titleEmphasis: 'le verbe',
    lead: 'Chaque phrase a perdu son verbe au passé composé. Lisez la phrase en français, regardez l’infinitif entre parenthèses, puis tapez l’auxiliaire et le participe passé dans le blanc.',
    steps: {
      read: 'Lisez la phrase et l’infinitif entre parenthèses.',
      type: 'Tapez la forme au passé composé dans le blanc.',
      check: 'Vérifiez. Une erreur donne droit à un indice et à une seconde tentative.'
    },
    start: (count) => `Commencer · ${count} ${count === 1 ? 'phrase' : 'phrases'}`,
    progress: (index, total) => `Phrase ${index} sur ${total}`,
    promptLabel: 'Mettez le verbe au passé composé',
    answerLabel: (position) => `Passé composé de la phrase ${position}`,
    placeholder: 'Forme au passé composé',
    inversionNote: 'Utilisez l’inversion pour cette question.',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Modifiez votre réponse et vérifiez à nouveau.',
    correctLabel: '✓ Très bien !',
    revealedLabel: 'Voici la phrase :',
    fallbackHint: 'Choisissez l’auxiliaire, formez le participe passé puis vérifiez l’accord.',
    nextSentence: 'Phrase suivante',
    doneEyebrow: 'ENTRAÎNEMENT TERMINÉ',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Vous avez complété ${total} ${total === 1 ? 'phrase' : 'phrases'} : ${first} du premier coup${second > 0 ? `, ${second} après un indice` : ''}. Les voici toutes.`,
    hints: {
      avoirEr: 'Verbe régulier en -er avec avoir : choisissez la forme d’avoir au présent et gardez le participe en -é. Avec avoir, il ne s’accorde pas avec le sujet.',
      avoirIrRe: 'Verbe régulier en -ir ou -re avec avoir : choisissez la forme d’avoir au présent et le participe régulier (-i ou -u). Avec avoir, il ne s’accorde pas avec le sujet.',
      irregularParticiple: 'Participe irrégulier : consultez la liste T04 de la bibliothèque, puis ajoutez la forme d’avoir au présent. Avec avoir, le participe ne s’accorde pas avec le sujet.',
      avoirNegation: 'La négation encadre l’auxiliaire : ne / n’ + avoir + pas + participe passé. Le participe ne change pas selon le sujet.',
      etreAgreement: 'Ce verbe prend être. Choisissez la forme d’être au présent, puis accordez le participe avec le sujet en genre et en nombre.',
      etreInversion: 'Utilisez l’inversion avec être : auxiliaire + trait d’union + pronom sujet. Accordez ensuite le participe avec le sujet.',
      pronominalAgreement: 'Verbes pronominaux : pronom réfléchi + être. Ici le pronom est objet direct, donc le participe s’accorde avec le sujet.',
      pronominalNoAgreement: 'Verbes pronominaux : pronom réfléchi + être. Ici le pronom est indirect ou un objet direct suit, donc le participe ne s’accorde pas.',
      pronominalNegation: 'Avec un verbe pronominal, ne / n’ se place avant le pronom réfléchi et pas après l’auxiliaire. Le pronom est objet direct, donc le participe s’accorde.'
    }
  },
  passeComposeTranslate: {
    eyebrow: 'TEMPS DU PASSÉ · A2',
    titleLead: 'Traduisez',
    titleEmphasis: 'hier',
    lead: 'Lisez la phrase en anglais et tapez sa traduction en français. Utilisez le passé composé, attention à l’auxiliaire et vérifiez l’accord avec être et les verbes pronominaux.',
    steps: {
      read: 'Lisez la phrase en anglais et repérez qui fait l’action.',
      type: 'Tapez la phrase complète en français au passé composé.',
      check: 'Vérifiez. Une erreur donne droit à un indice et à une seconde tentative.'
    },
    start: (count) => `Commencer · ${count} ${count === 1 ? 'phrase' : 'phrases'}`,
    progress: (index, total) => `Phrase ${index} sur ${total}`,
    promptLabel: 'En français, s’il vous plaît',
    answerLabel: (position) => `Traduction française de la phrase ${position}`,
    placeholder: 'Écrivez en français…',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Ajustez votre phrase et vérifiez à nouveau.',
    correctLabel: '✓ Très bien !',
    revealedLabel: 'Voici une traduction correcte :',
    fallbackHint: 'Choisissez l’auxiliaire, formez le participe passé puis vérifiez l’accord.',
    nextSentence: 'Phrase suivante',
    doneEyebrow: 'ENTRAÎNEMENT TERMINÉ',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Vous avez traduit ${total} ${total === 1 ? 'phrase' : 'phrases'} : ${first} du premier coup${second > 0 ? `, ${second} après un indice` : ''}. Les voici toutes.`,
    hints: {
      avoirRegular: 'Utilisez avoir au présent et le participe passé. Avec avoir, le participe ne s’accorde pas avec le sujet.',
      avoirIrregular: 'Utilisez avoir au présent, puis vérifiez la liste des participes irréguliers dans la bibliothèque. Pas d’accord avec le sujet.',
      avoirAfterObject: 'Utilisez avoir au présent. L’objet direct suit le verbe, donc le participe ne s’accorde pas avec le sujet.',
      etreAgreement: 'Ce verbe prend être au présent. Accordez le participe avec le sujet en genre et en nombre.',
      pronominalAgreement: 'Verbe pronominal : pronom réfléchi + être, et le participe s’accorde avec le sujet quand le pronom est objet direct.',
      pronominalNoAgreement: 'Verbe pronominal : le pronom réfléchi est indirect ou un objet direct suit, donc le participe ne s’accorde pas.',
      negationEtre: 'Placez ne … pas autour de l’auxiliaire. Avec être, le participe s’accorde avec le sujet.'
    }
  },
  passeComposeChoice: {
    eyebrow: 'TEMPS DU PASSÉ · A2',
    titleLead: 'Avoir ou',
    titleEmphasis: 'être ?',
    lead: 'Certains verbes peuvent prendre avoir ou être selon la phrase. Lisez la ligne, cherchez un objet direct et choisissez la forme qui convient.',
    steps: {
      read: 'Lisez la phrase et cherchez un objet direct.',
      choose: 'Choisissez la forme avec avoir ou être.',
      check: 'Vérifiez. Une erreur donne droit à un indice et à une seconde tentative.'
    },
    start: (count) => `Commencer · ${count} ${count === 1 ? 'phrase' : 'phrases'}`,
    progress: (index, total) => `Phrase ${index} sur ${total}`,
    promptLabel: 'Quelle forme complète la phrase ?',
    optionGroup: 'Options de réponse',
    optionLabel: (sentence, option) => `${option} pour ${sentence}`,
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Choisissez à nouveau et vérifiez une seconde fois.',
    correctLabel: '✓ Très bien !',
    revealedLabel: 'Voici la phrase :',
    fallbackHint: 'Cherchez un objet direct : avec lui, utilisez avoir ; sans lui, le verbe prend être et s’accorde.',
    nextSentence: 'Phrase suivante',
    doneEyebrow: 'ENTRAÎNEMENT TERMINÉ',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Vous avez choisi ${total} ${total === 1 ? 'forme' : 'formes'} : ${first} du premier coup${second > 0 ? `, ${second} après un indice` : ''}. Voici les phrases.`,
    hints: {
      avoirDirectObject: 'Le verbe a un objet direct ici, donc il prend avoir. Avec avoir, le participe ne s’accorde pas avec le sujet.',
      etreNoObject: 'Il n’y a pas d’objet direct ; le verbe décrit un mouvement ou un changement de lieu, donc il prend être et s’accorde avec le sujet.'
    }
  },
  passeComposeHalves: {
    eyebrow: 'TEMPS DU PASSÉ · A2',
    titleLead: 'Associez',
    titleEmphasis: 'les moitiés',
    lead: 'Cinq débuts au passé composé attendent leur fin. Choisissez une moitié dans la banque, puis touchez la phrase qu’elle complète.',
    steps: {
      choose: 'Touchez une moitié dans la banque, puis sa phrase. Touchez une moitié placée pour la reprendre.',
      change: 'Changez d’avis librement en déplaçant une moitié vers une autre phrase.',
      check: 'Vérifiez quand toutes les phrases sont complètes. Une erreur donne un indice et une seconde tentative.'
    },
    start: (count) => `Commencer · ${count} ${count === 1 ? 'phrase' : 'phrases'}`,
    bankLeft: (count) => `Banque de moitiés · ${count} restant${count === 1 ? '' : 's'}`,
    selected: (tile) => `Touchez maintenant une phrase pour « ${tile} ».`,
    bankInstruction: 'Touchez une moitié, puis sa phrase.',
    bankLabel: 'Banque de moitiés',
    bankEmpty: 'Chaque moitié a trouvé sa phrase.',
    blankWithTile: (tile, position) => `${tile}, phrase ${position}`,
    blank: (position) => `Fin de la phrase ${position}`,
    tryAgain: 'réessayez',
    dropHere: 'choisissez une moitié',
    hintLabel: 'Indice :',
    answerShown: 'Réponse affichée :',
    inPlace: (count) => `✳ ${count} en place.`,
    needsLook: (count) => `${count} ${count === 1 ? 'demande' : 'demandent'} encore un effort ; les indices sont sous chaque phrase.`,
    keepGoing: 'Remplissez les blancs restants et vérifiez à nouveau.',
    allComplete: '✓ Toutes les phrases sont complètes.',
    allCompleteDetail: 'Chaque moitié est à sa place.',
    doneEyebrow: 'ENTRAÎNEMENT TERMINÉ',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Vous avez associé ${total} ${total === 1 ? 'phrase' : 'phrases'} : ${first} du premier coup${second > 0 ? `, ${second} après un indice` : ''}. Les voici toutes.`,
    hints: {
      boire: 'Boire se marie avec ce qu’il y a dans votre verre.',
      ecrire: 'Écrire se marie avec quelque chose qu’on envoie ou qu’on lit.',
      conduire: 'Conduire se marie avec un véhicule.',
      ouvrir: 'Ouvrir se marie avec quelque chose qui peut s’ouvrir.',
      apprendre: 'Apprendre (une nouvelle) se marie avec une information.'
    }
  }
};
