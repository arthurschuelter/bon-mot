import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasseComposeMatchGame from './PasseComposeMatchGame';
import { matchSentences } from '../../../data/passeComposeMatch';
import { topics } from '../../../data/topics';

const [aller, manger] = matchSentences;
const topic = topics.find(entry => entry.slug === 'passe-compose')!;

function startGame(sentences = [aller, manger], distractors = 0) {
  render(<PasseComposeMatchGame topic={topic} sentences={sentences} distractors={distractors} />);
  userEvent.click(screen.getByRole('button', { name: /start/i }));
}

const bank = () => within(screen.getByLabelText('Verb bank'));
const button = (name: string | RegExp) => screen.getByRole('button', { name });
// Sentences are shuffled, so find each blank through its sentence text.
const blankFor = (before: string) => {
  const item = screen.getAllByRole('listitem').find((li) => within(li).queryByText(before));
  if (!item) throw new Error(`No sentence starting with ${before}`);
  return within(item).getByRole('button');
};

function place(tile: string, before: string) {
  userEvent.click(bank().getByRole('button', { name: tile }));
  userEvent.click(blankFor(before));
}

test('placing every verb correctly completes the round on the first try', () => {
  startGame();
  expect(button(/^check$/i)).toBeDisabled();

  place(aller.answer, aller.before);
  place(manger.answer, manger.before);
  userEvent.click(button(/^check$/i));

  expect(screen.getByText(/all sentences complete/i)).toBeInTheDocument();
  userEvent.click(button(/see how it went/i));
  expect(screen.getByRole('heading', { name: /bien joué/i })).toBeInTheDocument();
  expect(screen.getAllByText('First try')).toHaveLength(2);
  const results = within(screen.getByRole('region', { name: /bien joué/i }));
  expect(results.getByRole('link', { name: /back to passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
});

test('tapping a verb selects it and tapping it again deselects it', () => {
  startGame();
  const tile = bank().getByRole('button', { name: aller.answer });
  userEvent.click(tile);
  expect(tile).toHaveAttribute('aria-pressed', 'true');
  userEvent.click(tile);
  expect(tile).toHaveAttribute('aria-pressed', 'false');
});

test('a placed verb goes back to the bank when its blank is tapped', () => {
  startGame();
  place(aller.answer, aller.before);
  expect(bank().queryByRole('button', { name: aller.answer })).not.toBeInTheDocument();
  userEvent.click(blankFor(aller.before));
  expect(bank().getByRole('button', { name: aller.answer })).toBeInTheDocument();
});

test('placing a verb in a filled blank swaps the old one back to the bank', () => {
  startGame();
  place(aller.answer, aller.before);
  place(manger.answer, aller.before);
  expect(blankFor(aller.before)).toHaveTextContent(manger.answer);
  expect(bank().getByRole('button', { name: aller.answer })).toBeInTheDocument();
});

test('a miss gives a hint and sends the verb back; a correct second try counts as with a hint', () => {
  startGame();
  place(manger.answer, aller.before);
  place(aller.answer, manger.before);
  userEvent.click(button(/^check$/i));

  expect(screen.getByText(new RegExp(aller.hint))).toBeInTheDocument();
  expect(screen.getByText(/0 in place/i)).toBeInTheDocument();
  // Both wrong verbs return to the bank for another try.
  expect(bank().getAllByRole('button')).toHaveLength(2);

  place(aller.answer, aller.before);
  place(manger.answer, manger.before);
  userEvent.click(button(/check again/i));
  userEvent.click(button(/see how it went/i));
  expect(screen.getAllByText('With a hint')).toHaveLength(2);
});

test('a second miss reveals the right verb and marks it to review', () => {
  startGame([aller], 1);
  place(aller.distractor, aller.before);
  userEvent.click(button(/^check$/i));
  place(aller.distractor, aller.before);
  userEvent.click(button(/check again/i));

  expect(blankFor(aller.before)).toHaveTextContent(aller.answer);
  expect(blankFor(aller.before)).toBeDisabled();
  userEvent.click(button(/see how it went/i));
  expect(screen.getByText('To review')).toBeInTheDocument();
});

test('answers and distractors never repeat, so tiles are always distinct', () => {
  const words = matchSentences.flatMap((s) => [s.answer, s.distractor]);
  expect(new Set(words).size).toBe(words.length);
  expect(new Set(matchSentences.map((s) => s.id)).size).toBe(matchSentences.length);
});
