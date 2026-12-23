import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasseComposeTranslateGame from './PasseComposeTranslateGame';
import { translateQuestions } from '../../../data/passeComposeTranslate';
import { topics } from '../../../data/topics';

const topic = topics.find(entry => entry.slug === 'passe-compose')!;
const [vendre, attendre] = translateQuestions;

function startGame(questions = [vendre]) {
  render(<PasseComposeTranslateGame topic={topic} questions={questions} />);
  userEvent.click(screen.getByRole('button', { name: /start/i }));
}

const input = () => screen.getByRole('textbox');

test('translates a sentence on the first try', () => {
  startGame();
  userEvent.type(input(), "J'ai vendu mon vélo.");
  userEvent.click(screen.getByRole('button', { name: /^check$/i }));

  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByRole('heading', { name: /bien joué/i })).toBeInTheDocument();
  expect(screen.getByText('First try')).toBeInTheDocument();
  const results = within(screen.getByRole('region', { name: /bien joué/i }));
  expect(results.getByRole('link', { name: /back to passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
});

test('accepts an alternative answer without requiring final punctuation', () => {
  startGame([attendre]);
  userEvent.type(input(), 'On a attendu une heure');
  userEvent.click(screen.getByRole('button', { name: /^check$/i }));
  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
});

test('gives a hint first and reveals the translation after a second miss', () => {
  startGame([vendre]);
  userEvent.type(input(), "J'ai vendu mon velo.");
  userEvent.click(screen.getByRole('button', { name: /^check$/i }));
  expect(screen.getByText(/pas tout à fait/i)).toBeInTheDocument();
  expect(screen.getByText(/with avoir, the participle does not agree/i)).toBeInTheDocument();

  userEvent.click(screen.getByRole('button', { name: /check again/i }));
  expect(screen.getByText(/correct translation/i)).toBeInTheDocument();
  expect(input()).toHaveValue("J'ai vendu mon vélo.");
  expect(input()).toBeDisabled();

  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('To review')).toBeInTheDocument();
});

test('every translation prompt has unique ids and accepted answers', () => {
  expect(new Set(translateQuestions.map(question => question.id)).size).toBe(translateQuestions.length);
  expect(translateQuestions).toHaveLength(18);
  for (const question of translateQuestions) {
    expect(question.answers.length).toBeGreaterThan(0);
  }
});
