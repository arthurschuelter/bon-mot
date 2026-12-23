import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasseComposeHalvesGame from './PasseComposeHalvesGame';
import { halfPairs } from '../../../data/passeComposeHalves';
import { topics } from '../../../data/topics';

const topic = topics.find(entry => entry.slug === 'passe-compose')!;
const [boire, ecrire] = halfPairs;

function startGame(pairs = [boire], roundLength = 5) {
  render(<PasseComposeHalvesGame topic={topic} pairs={pairs} roundLength={roundLength} />);
  userEvent.click(screen.getByRole('button', { name: /start/i }));
}

const bank = () => within(screen.getByLabelText('Half bank'));
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const blankFor = (left: string) => {
  const item = screen.getAllByRole('listitem').find((li) => within(li).queryByText(left));
  if (!item) throw new Error(`No sentence starting with ${left}`);
  return within(item).getByRole('button');
};

function place(tile: string, left: string) {
  userEvent.click(bank().getByRole('button', { name: tile }));
  userEvent.click(blankFor(left));
}

test('matching every half completes the round on the first try', () => {
  startGame();
  expect(button(/^check$/i)).toBeDisabled();

  place(boire.right, boire.left);
  userEvent.click(button(/^check$/i));

  expect(screen.getByText(/all sentences complete/i)).toBeInTheDocument();
  userEvent.click(button(/see how it went/i));
  expect(screen.getByRole('heading', { name: /bien joué/i })).toBeInTheDocument();
  expect(screen.getByText('First try')).toBeInTheDocument();
  const results = within(screen.getByRole('region', { name: /bien joué/i }));
  expect(results.getByRole('link', { name: /back to passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
});

test('tapping a half selects it and tapping it again deselects it', () => {
  startGame();
  const tile = bank().getByRole('button', { name: boire.right });
  userEvent.click(tile);
  expect(tile).toHaveAttribute('aria-pressed', 'true');
  userEvent.click(tile);
  expect(tile).toHaveAttribute('aria-pressed', 'false');
});

test('a placed half goes back to the bank when its blank is tapped', () => {
  startGame();
  place(boire.right, boire.left);
  expect(bank().queryByRole('button', { name: boire.right })).not.toBeInTheDocument();
  userEvent.click(blankFor(boire.left));
  expect(bank().getByRole('button', { name: boire.right })).toBeInTheDocument();
});

test('a miss gives a hint and sends the half back; a correct second try counts as with a hint', () => {
  startGame([boire, ecrire], 2);
  place(ecrire.right, boire.left);
  place(boire.right, ecrire.left);
  userEvent.click(button(/^check$/i));

  expect(screen.getByText(/0 in place/i)).toBeInTheDocument();
  expect(screen.getByText(/0 in place/i).closest('p')).toHaveTextContent(/2 need another look/i);
  expect(bank().getAllByRole('button')).toHaveLength(2);

  place(boire.right, boire.left);
  place(ecrire.right, ecrire.left);
  userEvent.click(button(/check again/i));
  userEvent.click(button(/see how it went/i));
  expect(screen.getAllByText('With a hint')).toHaveLength(2);
});

test('a second miss reveals the answer and marks it to review', () => {
  startGame([boire, ecrire], 2);
  place(ecrire.right, boire.left);
  place(boire.right, ecrire.left);
  userEvent.click(button(/^check$/i));

  place(ecrire.right, boire.left);
  place(boire.right, ecrire.left);
  userEvent.click(button(/check again/i));

  expect(blankFor(boire.left)).toHaveTextContent(boire.right);
  expect(blankFor(boire.left)).toBeDisabled();
  expect(screen.getAllByText(/answer shown/i)).toHaveLength(2);
  userEvent.click(button(/see how it went/i));
  expect(screen.getAllByText('To review')).toHaveLength(2);
});

test('every pair has a unique id and distinct right half', () => {
  expect(new Set(halfPairs.map(pair => pair.id)).size).toBe(halfPairs.length);
  expect(new Set(halfPairs.map(pair => pair.right)).size).toBe(halfPairs.length);
  expect(halfPairs).toHaveLength(5);
});
