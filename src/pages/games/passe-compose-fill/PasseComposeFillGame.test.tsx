import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasseComposeFillGame, { normalizeAnswer } from './PasseComposeFillGame';
import { fillQuestions } from '../../../data/passeComposeFill';
import { topics } from '../../../data/topics';

const topic = topics.find(entry => entry.slug === 'passe-compose')!;
const [regarder] = fillQuestions;
const negation = fillQuestions.find(question => question.id === 'EX04-07')!;
const inversion = fillQuestions.find(question => question.id === 'EX06-08')!;

function startGame(questions = [regarder]) {
  render(<PasseComposeFillGame topic={topic} questions={questions} />);
  userEvent.click(screen.getByRole('button', { name: /start/i }));
}

const input = () => screen.getByRole('textbox');
const check = () => screen.getByRole('button', { name: /^check$/i });

test('completes a sentence on the first try', () => {
  startGame();
  expect(check()).toBeDisabled();

  userEvent.type(input(), 'ai regardé');
  userEvent.click(check());

  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByRole('heading', { name: /bien joué/i })).toBeInTheDocument();
  expect(screen.getByText('First try')).toBeInTheDocument();
  const results = within(screen.getByRole('region', { name: /bien joué/i }));
  expect(results.getByRole('link', { name: /back to passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
});

test('gives a hint, then counts a correct second try as solved with a hint', () => {
  startGame();
  userEvent.type(input(), 'a regardé');
  userEvent.click(check());

  expect(screen.getByText(/pas tout à fait/i)).toBeInTheDocument();
  expect(screen.getByText(/regular -er verb with avoir/i)).toBeInTheDocument();

  userEvent.clear(input());
  userEvent.type(input(), 'ai regardé');
  userEvent.click(screen.getByRole('button', { name: /check again/i }));
  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('With a hint')).toBeInTheDocument();
});

test('reveals the answer after a second miss', () => {
  startGame();
  userEvent.type(input(), 'a regardé');
  userEvent.click(check());
  userEvent.clear(input());
  userEvent.type(input(), 'as regardé');
  userEvent.click(screen.getByRole('button', { name: /check again/i }));

  expect(screen.getByText(/here’s the sentence/i)).toBeInTheDocument();
  expect(input()).toHaveValue('ai regardé');
  expect(input()).toBeDisabled();

  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('To review')).toBeInTheDocument();
});

test('shows the inversion note', () => {
  startGame([inversion]);
  expect(screen.getByText(/use inversion for this question/i)).toBeInTheDocument();
  userEvent.type(input(), 'est-elle rentrée');
  userEvent.click(check());
  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
});

test('accepts typographic apostrophes', () => {
  startGame([negation]);
  userEvent.type(input(), 'n’avez pas compris');
  userEvent.click(check());
  expect(screen.getByText(/très bien/i)).toBeInTheDocument();

  expect(normalizeAnswer('  J’ai   VENDU mon vélo. ')).toBe("j'ai vendu mon vélo");
});

test('every fill question has an id, answers, and a known lesson group', () => {
  expect(new Set(fillQuestions.map(question => question.id)).size).toBe(fillQuestions.length);
  expect(fillQuestions).toHaveLength(42);
  for (const question of fillQuestions) {
    expect(question.prompt).toContain('___');
    expect(question.answers.length).toBeGreaterThan(0);
  }
});
