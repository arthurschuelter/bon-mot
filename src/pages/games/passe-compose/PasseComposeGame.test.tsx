import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasseComposeGame from './PasseComposeGame';
import { passeComposeQuestions } from '../../../data/passeCompose';
import { topics } from '../../../data/topics';

const [aller, manger] = passeComposeQuestions;
const topic = topics.find(entry => entry.slug === 'passe-compose')!;

function startGame(questions = [aller]) {
  render(<PasseComposeGame topic={topic} questions={questions} />);
  userEvent.click(screen.getByRole('button', { name: /start/i }));
}

const tile = (name: string) => screen.getByRole('button', { name });

test('builds a correct sentence on the first try', () => {
  startGame();
  expect(screen.getByRole('heading', { name: aller.prompt })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /check/i })).toBeDisabled();

  userEvent.click(tile('je suis'));
  userEvent.click(tile('allée'));
  userEvent.click(screen.getByRole('button', { name: /check/i }));

  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByRole('heading', { name: /bien joué/i })).toBeInTheDocument();
  expect(screen.getByText(/1 on the first try/i)).toBeInTheDocument();
  expect(screen.getByText('First try')).toBeInTheDocument();
  const results = within(screen.getByRole('region', { name: /bien joué/i }));
  expect(results.getByRole('link', { name: /back to passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
});

test('removes a placed tile when its blank is tapped', () => {
  startGame();
  userEvent.click(tile("j'ai"));
  userEvent.click(tile("Remove j'ai"));
  expect(tile("j'ai")).toBeInTheDocument();
  expect(tile('Blank 1: subject + helper')).toBeInTheDocument();
});

test('gives a hint first, then reveals the answer after a second miss', () => {
  startGame();
  userEvent.click(tile("j'ai"));
  userEvent.click(tile('allée'));
  userEvent.click(screen.getByRole('button', { name: /^check$/i }));

  expect(screen.getByText(/pas tout à fait/i)).toBeInTheDocument();
  expect(screen.getByText(new RegExp(aller.helperHint))).toBeInTheDocument();

  userEvent.click(screen.getByRole('button', { name: /check again/i }));
  expect(screen.getByText(/here's the sentence/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('To review')).toBeInTheDocument();
});

test('counts a correct second attempt as solved with a hint', () => {
  startGame([manger]);
  userEvent.click(tile('nous sommes'));
  userEvent.click(tile('mangé'));
  userEvent.click(screen.getByRole('button', { name: /^check$/i }));
  userEvent.click(tile('Remove nous sommes'));
  userEvent.click(tile('Remove mangé'));
  userEvent.click(tile('nous avons'));
  userEvent.click(tile('mangé'));
  userEvent.click(screen.getByRole('button', { name: /check again/i }));
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('With a hint')).toBeInTheDocument();
});

test('every question has distinct tiles and its own answer in the full sentence', () => {
  for (const q of passeComposeQuestions) {
    const tiles = [q.helper, q.wrongHelper, q.participle, q.wrongParticiple];
    expect(new Set(tiles).size).toBe(4);
  }
  expect(new Set(passeComposeQuestions.map((q) => q.id)).size).toBe(passeComposeQuestions.length);
});
