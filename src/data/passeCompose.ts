// Sentences for the passé composé builder. Each sentence has two blanks:
// the subject with its helper verb (avoir or être), then the past participle.
// Every question offers one wrong option for each blank.
export interface PasseComposeQuestion {
  id: string;
  prompt: string;
  before: string;
  after: string;
  helper: string;
  wrongHelper: string;
  participle: string;
  wrongParticiple: string;
  helperHint: string;
  participleHint: string;
}

export const passeComposeQuestions: PasseComposeQuestion[] = [
  {
    id: 'aller-marche',
    prompt: 'Yesterday, I (f.) went to the market.',
    before: 'Hier,', after: 'au marché.',
    helper: 'je suis', wrongHelper: "j'ai",
    participle: 'allée', wrongParticiple: 'allé',
    helperHint: 'Aller is a verb of movement, so it takes être.',
    participleHint: 'With être, the participle agrees with the subject. Here, je is feminine.'
  },
  {
    id: 'manger-restaurant',
    prompt: 'Last night, we ate at the restaurant.',
    before: 'Hier soir,', after: 'au restaurant.',
    helper: 'nous avons', wrongHelper: 'nous sommes',
    participle: 'mangé', wrongParticiple: 'mangés',
    helperHint: 'Most verbs, including manger, take avoir.',
    participleHint: 'With avoir, the participle does not agree with the subject.'
  },
  {
    id: 'arriver-retard',
    prompt: 'This morning, she arrived late.',
    before: 'Ce matin,', after: 'en retard.',
    helper: 'elle est', wrongHelper: 'elle a',
    participle: 'arrivée', wrongParticiple: 'arrivé',
    helperHint: 'Arriver is one of the être verbs: arriving and leaving, coming and going.',
    participleHint: 'With être, the participle agrees with elle, so it takes an -e.'
  },
  {
    id: 'finir-devoirs',
    prompt: 'This evening, they (m.) finished their homework.',
    before: 'Ce soir,', after: 'leurs devoirs.',
    helper: 'ils ont', wrongHelper: 'ils sont',
    participle: 'fini', wrongParticiple: 'finis',
    helperHint: 'Finir takes avoir.',
    participleHint: 'With avoir, the participle stays as it is: fini.'
  },
  {
    id: 'prendre-train',
    prompt: 'On Saturday, I took the train.',
    before: 'Samedi,', after: 'le train.',
    helper: "j'ai", wrongHelper: 'je suis',
    participle: 'pris', wrongParticiple: 'prendu',
    helperHint: 'Prendre takes avoir.',
    participleHint: 'Prendre has an irregular participle: pris.'
  },
  {
    id: 'voir-film',
    prompt: 'On Sunday, did you (tu) see the film?',
    before: 'Dimanche,', after: 'le film ?',
    helper: 'tu as', wrongHelper: 'tu es',
    participle: 'vu', wrongParticiple: 'voyé',
    helperHint: 'Voir takes avoir.',
    participleHint: 'Voir has a short, irregular participle: vu.'
  },
  {
    id: 'partir-tot',
    prompt: 'On Friday, they (f.) left early.',
    before: 'Vendredi,', after: 'tôt.',
    helper: 'elles sont', wrongHelper: 'elles ont',
    participle: 'parties', wrongParticiple: 'partis',
    helperHint: 'Partir is a verb of movement, so it takes être.',
    participleHint: 'With être, the participle agrees with elles: feminine and plural, so -es.'
  },
  {
    id: 'naitre-lyon',
    prompt: 'In 1990, he was born in Lyon.',
    before: 'En 1990,', after: 'à Lyon.',
    helper: 'il est', wrongHelper: 'il a',
    participle: 'né', wrongParticiple: 'née',
    helperHint: 'Naître takes être.',
    participleHint: 'The participle agrees with il, which is masculine: né.'
  },
  {
    id: 'se-reveiller',
    prompt: 'This morning, we (f.) woke up at seven.',
    before: 'Ce matin,', after: 'à sept heures.',
    helper: 'nous nous sommes', wrongHelper: 'nous nous avons',
    participle: 'réveillées', wrongParticiple: 'réveillé',
    helperHint: 'Reflexive verbs like se réveiller always take être.',
    participleHint: 'With être, the participle agrees with nous: feminine and plural, so -ées.'
  },
  {
    id: 'ecrire-lettre',
    prompt: 'Yesterday, I wrote a letter.',
    before: 'Hier,', after: 'une lettre.',
    helper: "j'ai", wrongHelper: 'je suis',
    participle: 'écrit', wrongParticiple: 'écrivé',
    helperHint: 'Écrire takes avoir.',
    participleHint: 'Écrire has an irregular participle: écrit.'
  },
  {
    id: 'rentrer-maison',
    prompt: 'On Tuesday, you (vous, m. pl.) came home.',
    before: 'Mardi,', after: 'à la maison.',
    helper: 'vous êtes', wrongHelper: 'vous avez',
    participle: 'rentrés', wrongParticiple: 'rentré',
    helperHint: 'Rentrer, coming home, takes être.',
    participleHint: 'With être, the participle agrees with vous, plural here, so -s.'
  },
  {
    id: 'faire-courses',
    prompt: 'On Monday, she did the shopping.',
    before: 'Lundi,', after: 'les courses.',
    helper: 'elle a', wrongHelper: 'elle est',
    participle: 'fait', wrongParticiple: 'faite',
    helperHint: 'Faire takes avoir.',
    participleHint: 'With avoir, the participle does not agree with elle: fait.'
  },
  {
    id: 'rester-maison',
    prompt: 'On Sunday, they (m.) stayed at home.',
    before: 'Dimanche,', after: 'à la maison.',
    helper: 'ils sont', wrongHelper: 'ils ont',
    participle: 'restés', wrongParticiple: 'resté',
    helperHint: 'Rester is one of the être verbs.',
    participleHint: 'With être, the participle agrees with ils, plural, so -s.'
  },
  {
    id: 'boire-cafe',
    prompt: 'This morning, I drank a coffee.',
    before: 'Ce matin,', after: 'un café.',
    helper: "j'ai", wrongHelper: 'je suis',
    participle: 'bu', wrongParticiple: 'buvé',
    helperHint: 'Boire takes avoir.',
    participleHint: 'Boire has an irregular participle: bu.'
  }
];
