// Fill-in-the-blank sentences from the passé composé exercises (EX01, EX02,
// EX04, EX06 and EX08). Prompts stay in French; hints are localized in i18n.
// Answers use straight apostrophes so both straight and typographic input match
// after normalization.
export type FillHintKey =
  | 'avoirEr'
  | 'avoirIrRe'
  | 'irregularParticiple'
  | 'avoirNegation'
  | 'etreAgreement'
  | 'etreInversion'
  | 'pronominalAgreement'
  | 'pronominalNoAgreement'
  | 'pronominalNegation';

export interface FillQuestion {
  id: string;
  prompt: string;
  answers: string[];
  hintKey: FillHintKey;
  inversion?: boolean;
}

export const fillQuestions: FillQuestion[] = [
  // EX01. Regular -er verbs with avoir
  { id: 'EX01-01', prompt: "J'___ (regarder) la bande-annonce.", answers: ['ai regardé'], hintKey: 'avoirEr' },
  { id: 'EX01-02', prompt: 'Tu ___ (acheter) les billets ?', answers: ['as acheté'], hintKey: 'avoirEr' },
  { id: 'EX01-03', prompt: 'Elle ___ (préparer) le dîner.', answers: ['a préparé'], hintKey: 'avoirEr' },
  { id: 'EX01-04', prompt: 'Nous ___ (écouter) la radio.', answers: ['avons écouté'], hintKey: 'avoirEr' },
  { id: 'EX01-05', prompt: 'Vous ___ (visiter) le musée ?', answers: ['avez visité'], hintKey: 'avoirEr' },
  { id: 'EX01-06', prompt: 'Ils ___ (danser) toute la nuit.', answers: ['ont dansé'], hintKey: 'avoirEr' },
  { id: 'EX01-07', prompt: 'On ___ (manger) au café.', answers: ['a mangé'], hintKey: 'avoirEr' },
  { id: 'EX01-08', prompt: 'Les enfants ___ (jouer) dehors.', answers: ['ont joué'], hintKey: 'avoirEr' },

  // EX02. Regular -ir and -re verbs
  { id: 'EX02-01', prompt: 'Le film ___ (finir) à minuit.', answers: ['a fini'], hintKey: 'avoirIrRe' },
  { id: 'EX02-02', prompt: "J'___ (attendre) le bus.", answers: ['ai attendu'], hintKey: 'avoirIrRe' },
  { id: 'EX02-03', prompt: 'Nous ___ (choisir) un dessert.', answers: ['avons choisi'], hintKey: 'avoirIrRe' },
  { id: 'EX02-04', prompt: 'Tu ___ (répondre) au message ?', answers: ['as répondu'], hintKey: 'avoirIrRe' },
  { id: 'EX02-05', prompt: 'Ils ___ (vendre) leur appartement.', answers: ['ont vendu'], hintKey: 'avoirIrRe' },
  { id: 'EX02-06', prompt: 'Elle ___ (réussir) son examen.', answers: ['a réussi'], hintKey: 'avoirIrRe' },
  { id: 'EX02-07', prompt: 'Vous ___ (entendre) ce bruit ?', answers: ['avez entendu'], hintKey: 'avoirIrRe' },
  { id: 'EX02-08', prompt: 'Les arbres ___ (grandir) très vite.', answers: ['ont grandi'], hintKey: 'avoirIrRe' },

  // EX04. Irregular participles
  { id: 'EX04-01', prompt: "J'___ (boire) un café.", answers: ['ai bu'], hintKey: 'irregularParticiple' },
  { id: 'EX04-02', prompt: 'Nous ___ (voir) la tour Eiffel.', answers: ['avons vu'], hintKey: 'irregularParticiple' },
  { id: 'EX04-03', prompt: 'Elle ___ (écrire) une carte postale.', answers: ['a écrit'], hintKey: 'irregularParticiple' },
  { id: 'EX04-04', prompt: 'Tu ___ (mettre) ton manteau ?', answers: ['as mis'], hintKey: 'irregularParticiple' },
  { id: 'EX04-05', prompt: 'Ils ___ (prendre) le métro.', answers: ['ont pris'], hintKey: 'irregularParticiple' },
  { id: 'EX04-06', prompt: 'Il ___ (pleuvoir) hier.', answers: ['a plu'], hintKey: 'irregularParticiple' },
  { id: 'EX04-07', prompt: "Vous ___ (ne pas comprendre) la question.", answers: ["n'avez pas compris"], hintKey: 'avoirNegation' },
  { id: 'EX04-08', prompt: "J'___ (devoir) partir tôt.", answers: ['ai dû'], hintKey: 'irregularParticiple' },
  { id: 'EX04-09', prompt: 'Ils ___ (ouvrir) la porte.', answers: ['ont ouvert'], hintKey: 'irregularParticiple' },
  { id: 'EX04-10', prompt: 'Elle ___ (recevoir) un cadeau.', answers: ['a reçu'], hintKey: 'irregularParticiple' },

  // EX06. Verbs with être
  { id: 'EX06-01', prompt: 'Marie ___ (arriver) en avance.', answers: ['est arrivée'], hintKey: 'etreAgreement' },
  { id: 'EX06-02', prompt: 'Mes frères ___ (partir) ce matin.', answers: ['sont partis'], hintKey: 'etreAgreement' },
  { id: 'EX06-03', prompt: 'Mes sœurs ___ (rester) à la maison.', answers: ['sont restées'], hintKey: 'etreAgreement' },
  { id: 'EX06-04', prompt: 'Victor Hugo ___ (naître) en 1802.', answers: ['est né'], hintKey: 'etreAgreement' },
  { id: 'EX06-05', prompt: 'Le verre ___ (tomber) par terre.', answers: ['est tombé'], hintKey: 'etreAgreement' },
  { id: 'EX06-06', prompt: 'Léa et Hugo ___ (aller) au cinéma.', answers: ['sont allés'], hintKey: 'etreAgreement' },
  { id: 'EX06-07', prompt: 'La réalisatrice ___ (venir) à la séance.', answers: ['est venue'], hintKey: 'etreAgreement' },
  { id: 'EX06-08', prompt: 'À quelle heure ___ (elle, rentrer) ?', answers: ['est-elle rentrée'], hintKey: 'etreInversion', inversion: true },

  // EX08. Pronominal verbs
  { id: 'EX08-01', prompt: 'Elle ___ (se réveiller) à six heures.', answers: ["s'est réveillée"], hintKey: 'pronominalAgreement' },
  { id: 'EX08-02', prompt: 'Ils ___ (se promener) dans le parc.', answers: ['se sont promenés'], hintKey: 'pronominalAgreement' },
  { id: 'EX08-03', prompt: "Elles ___ (s'habiller) rapidement.", answers: ['se sont habillées'], hintKey: 'pronominalAgreement' },
  { id: 'EX08-04', prompt: 'Julie ___ (se brosser) les dents.', answers: ["s'est brossé"], hintKey: 'pronominalNoAgreement' },
  { id: 'EX08-05', prompt: 'Ils ___ (se téléphoner) hier.', answers: ['se sont téléphoné'], hintKey: 'pronominalNoAgreement' },
  { id: 'EX08-06', prompt: 'Nous (m.) ___ (se rencontrer) à Paris.', answers: ['nous sommes rencontrés'], hintKey: 'pronominalAgreement' },
  { id: 'EX08-07', prompt: "Elles ___ (s'écrire) souvent.", answers: ['se sont écrit'], hintKey: 'pronominalNoAgreement' },
  { id: 'EX08-08', prompt: 'Je (f.) ___ (ne pas se coucher) tard.', answers: ['ne me suis pas couchée'], hintKey: 'pronominalNegation' }
];
