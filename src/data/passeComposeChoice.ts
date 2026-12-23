// Multiple-choice sentences from EX09: choose between avoir and être.
export type ChoiceHintKey = 'avoirDirectObject' | 'etreNoObject';

export interface ChoiceQuestion {
  id: string;
  prompt: string;
  options: [string, string];
  answer: string;
  hintKey: ChoiceHintKey;
}

export const choiceQuestions: ChoiceQuestion[] = [
  { id: 'EX09-01', prompt: 'Elle ___ la voiture du garage.', options: ['a sorti', 'est sortie'], answer: 'a sorti', hintKey: 'avoirDirectObject' },
  { id: 'EX09-02', prompt: 'Elle ___ avec ses amis.', options: ['a sorti', 'est sortie'], answer: 'est sortie', hintKey: 'etreNoObject' },
  { id: 'EX09-03', prompt: 'Nous ___ les valises au grenier.', options: ['avons monté', 'sommes montés'], answer: 'avons monté', hintKey: 'avoirDirectObject' },
  { id: 'EX09-04', prompt: 'Ils ___ au dernier étage.', options: ['ont monté', 'sont montés'], answer: 'sont montés', hintKey: 'etreNoObject' },
  { id: 'EX09-05', prompt: "J'___ deux semaines à Rome.", options: ['ai passé', 'suis passé'], answer: 'ai passé', hintKey: 'avoirDirectObject' },
  { id: 'EX09-06', prompt: 'Le facteur ___ ce matin.', options: ['a passé', 'est passé'], answer: 'est passé', hintKey: 'etreNoObject' },
  { id: 'EX09-07', prompt: "Le chef ___ l'omelette.", options: ['a retourné', 'est retourné'], answer: 'a retourné', hintKey: 'avoirDirectObject' },
  { id: 'EX09-08', prompt: "Elle ___ les plantes avant l'orage.", options: ['a rentré', 'est rentrée'], answer: 'a rentré', hintKey: 'avoirDirectObject' }
];
