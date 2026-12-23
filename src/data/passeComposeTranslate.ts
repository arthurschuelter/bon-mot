// English-to-French translation prompts from the passé composé exercises
// (EX03, EX07 and EX10). Slash alternatives in the source become accepted answers.
export type TranslateHintKey =
  | 'avoirRegular'
  | 'avoirIrregular'
  | 'avoirAfterObject'
  | 'etreAgreement'
  | 'pronominalAgreement'
  | 'pronominalNoAgreement'
  | 'negationEtre';

export interface TranslateQuestion {
  id: string;
  prompt: string;
  answers: string[];
  hintKey: TranslateHintKey;
}

export const translateQuestions: TranslateQuestion[] = [
  // EX03. Translation with regular verbs
  { id: 'EX03-01', prompt: 'I sold my bike.', answers: ["J'ai vendu mon vélo."], hintKey: 'avoirRegular' },
  { id: 'EX03-02', prompt: 'We waited an hour.', answers: ['Nous avons attendu une heure.', 'On a attendu une heure.'], hintKey: 'avoirRegular' },
  { id: 'EX03-03', prompt: 'She chose a red dress.', answers: ['Elle a choisi une robe rouge.'], hintKey: 'avoirRegular' },
  { id: 'EX03-04', prompt: 'They (m.) watched a film.', answers: ['Ils ont regardé un film.'], hintKey: 'avoirRegular' },
  { id: 'EX03-05', prompt: 'He lost his keys.', answers: ['Il a perdu ses clés.'], hintKey: 'avoirRegular' },
  { id: 'EX03-06', prompt: 'You (tu) finished your work.', answers: ['Tu as fini ton travail.'], hintKey: 'avoirRegular' },

  // EX07. Translation with être and irregular verbs
  { id: 'EX07-01', prompt: 'We (m.) went to Lyon.', answers: ['Nous sommes allés à Lyon.', 'On est allés à Lyon.'], hintKey: 'etreAgreement' },
  { id: 'EX07-02', prompt: 'She left last night.', answers: ['Elle est partie hier soir.'], hintKey: 'etreAgreement' },
  { id: 'EX07-03', prompt: 'I read the script.', answers: ["J'ai lu le scénario."], hintKey: 'avoirIrregular' },
  { id: 'EX07-04', prompt: 'They (f.) came back on Monday.', answers: ['Elles sont revenues lundi.'], hintKey: 'etreAgreement' },
  { id: 'EX07-05', prompt: 'He was born in Brazil.', answers: ['Il est né au Brésil.'], hintKey: 'etreAgreement' },
  { id: 'EX07-06', prompt: 'I had to work.', answers: ["J'ai dû travailler."], hintKey: 'avoirIrregular' },

  // EX10. Mixed translation
  { id: 'EX10-01', prompt: 'She got up early.', answers: ["Elle s'est levée tôt."], hintKey: 'pronominalAgreement' },
  { id: 'EX10-02', prompt: 'They (m.) spoke to each other.', answers: ['Ils se sont parlé.'], hintKey: 'pronominalNoAgreement' },
  { id: 'EX10-03', prompt: 'He took the suitcases down.', answers: ['Il a descendu les valises.'], hintKey: 'avoirAfterObject' },
  { id: 'EX10-04', prompt: 'We (f.) had fun at the party.', answers: ['Nous nous sommes amusées à la fête.', "On s'est amusées à la fête."], hintKey: 'pronominalAgreement' },
  { id: 'EX10-05', prompt: 'She washed her hair.', answers: ["Elle s'est lavé les cheveux."], hintKey: 'pronominalNoAgreement' },
  { id: 'EX10-06', prompt: 'I did not go out. (m.)', answers: ['Je ne suis pas sorti.'], hintKey: 'negationEtre' }
];
