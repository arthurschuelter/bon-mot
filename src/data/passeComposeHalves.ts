// Match-the-halves pairs from EX05. Left halves stay in order in the list;
// right halves are dealt as tiles.
export type HalfHintKey = 'boire' | 'ecrire' | 'conduire' | 'ouvrir' | 'apprendre';

export interface HalfPair {
  id: string;
  left: string;
  right: string;
  hintKey: HalfHintKey;
}

export const halfPairs: HalfPair[] = [
  { id: 'EX05-01', left: 'Il a bu', right: "un verre d'eau", hintKey: 'boire' },
  { id: 'EX05-02', left: 'Nous avons écrit', right: 'un long courriel', hintKey: 'ecrire' },
  { id: 'EX05-03', left: 'Elle a conduit', right: 'un camion', hintKey: 'conduire' },
  { id: 'EX05-04', left: 'Tu as ouvert', right: 'la fenêtre', hintKey: 'ouvrir' },
  { id: 'EX05-05', left: "J'ai appris", right: 'la nouvelle à la radio', hintKey: 'apprendre' }
];
