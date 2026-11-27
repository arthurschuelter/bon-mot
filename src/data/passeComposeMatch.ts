// Sentences for the passé composé drag-and-drop game. Each sentence has one
// blank that takes the full compound verb (helper + past participle).
// Every answer and every distractor must be unique across the whole list,
// so a round never shows two identical word tiles.
export interface MatchSentence {
  id: string;
  prompt: string;
  before: string;
  after: string;
  answer: string;
  distractor: string;
  hint: string;
}

export const matchSentences: MatchSentence[] = [
  { id: 'aller-cinema', prompt: 'Yesterday, we (m.) went to the cinema.', before: 'Hier, nous', after: 'au cinéma.', answer: 'sommes allés', distractor: 'avons allé', hint: 'Aller takes être, and the participle agrees with nous.' },
  { id: 'manger-croissant', prompt: 'This morning, she ate a croissant.', before: 'Ce matin, elle', after: 'un croissant.', answer: 'a mangé', distractor: 'est mangée', hint: 'Manger takes avoir, so the participle does not agree.' },
  { id: 'prendre-train', prompt: 'On Saturday, they took the 8 o’clock train.', before: 'Samedi, ils', after: 'le train de 8 h.', answer: 'ont pris', distractor: 'ont prendu', hint: 'Prendre has an irregular participle: pris.' },
  { id: 'voir-film', prompt: 'Did you (tu) see this film?', before: 'Tu', after: 'ce film ?', answer: 'as vu', distractor: 'as voyé', hint: 'Voir takes avoir, with the short participle vu.' },
  { id: 'arriver-retard', prompt: 'My parents arrived late.', before: 'Mes parents', after: 'en retard.', answer: 'sont arrivés', distractor: 'ont arrivé', hint: 'Arriver is an être verb; the participle agrees with a plural subject.' },
  { id: 'naitre-1998', prompt: 'I (m.) was born in 1998.', before: 'Je', after: 'en 1998.', answer: 'suis né', distractor: 'ai né', hint: 'Naître takes être.' },
  { id: 'finir-devoirs', prompt: 'Did you (vous) finish your homework?', before: 'Vous', after: 'vos devoirs ?', answer: 'avez fini', distractor: 'êtes finis', hint: 'Finir takes avoir, and the participle stays fini.' },
  { id: 'ecrire-lettre', prompt: 'She wrote a letter to her grandmother.', before: 'Elle', after: 'une lettre à sa grand-mère.', answer: 'a écrit', distractor: 'a écrivé', hint: 'Écrire has an irregular participle: écrit.' },
  { id: 'rester-maison', prompt: 'The girls stayed at home.', before: 'Les filles', after: 'à la maison.', answer: 'sont restées', distractor: 'ont resté', hint: 'Rester takes être; the participle agrees with feminine plural les filles.' },
  { id: 'boire-cafe', prompt: 'He drank a coffee.', before: 'Il', after: 'un café.', answer: 'a bu', distractor: 'a buvé', hint: 'Boire has an irregular participle: bu.' },
  { id: 'faire-courses', prompt: 'We did the shopping.', before: 'Nous', after: 'les courses.', answer: 'avons fait', distractor: 'avons faisé', hint: 'Faire has an irregular participle: fait.' },
  { id: 'partir-tot', prompt: 'They (f.) left early this morning.', before: 'Elles', after: 'tôt ce matin.', answer: 'sont parties', distractor: 'ont parti', hint: 'Partir takes être; the participle agrees with elles, so -es.' },
  { id: 'se-reveiller', prompt: 'I (m.) woke up at seven.', before: 'Je', after: 'à sept heures.', answer: 'me suis réveillé', distractor: "m'ai réveillé", hint: 'Reflexive verbs like se réveiller always take être.' },
  { id: 'ouvrir-porte', prompt: 'Did you (tu) open the door?', before: 'Tu', after: 'la porte ?', answer: 'as ouvert', distractor: 'as ouvri', hint: 'Ouvrir has an irregular participle: ouvert.' },
  { id: 'tomber-escalier', prompt: 'He fell on the stairs.', before: 'Il', after: 'dans l’escalier.', answer: 'est tombé', distractor: 'a tombé', hint: 'Tomber is an être verb.' },
  { id: 'dire-verite', prompt: 'You (vous) told the truth.', before: 'Vous', after: 'la vérité.', answer: 'avez dit', distractor: 'avez disé', hint: 'Dire has an irregular participle: dit.' }
];
