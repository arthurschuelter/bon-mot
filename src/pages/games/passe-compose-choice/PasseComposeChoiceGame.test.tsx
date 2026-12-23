import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasseComposeChoiceGame from './PasseComposeChoiceGame';
import { choiceQuestions } from '../../../data/passeComposeChoice';
import { topics } from '../../../data/topics';

const topic = topics.find(entry => entry.slug === 'passe-compose')!;
const [sortirVoiture] = choiceQuestions;

function startGame(questions = [sortirVoiture]) {
  render(<PasseComposeChoiceGame topic={topic} questions={questions} />);
  userEvent.click(screen.getByRole('button', { name: /start/i }));
}

const option = (text: string) => screen.getByRole('button', { name: new RegExp(`^${text} for`, 'i') });
const check = () => screen.getByRole('button', { name: /^check$/i });

test('chooses the right auxiliary form on the first try', () => {
  startGame();
  expect(check()).toBeDisabled();

  userEvent.click(option('a sorti'));
  userEvent.click(check());

  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByRole('heading', { name: /bien joué/i })).toBeInTheDocument();
  expect(screen.getByText('First try')).toBeInTheDocument();
  const results = within(screen.getByRole('region', { name: /bien joué/i }));
  expect(results.getByRole('link', { name: /back to passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
});

test('gives a hint and allows a correct second choice', () => {
  startGame();
  userEvent.click(option('est sortie'));
  userEvent.click(check());

  expect(screen.getByText(/pas tout à fait/i)).toBeInTheDocument();
  expect(screen.getByText(/direct object here/i)).toBeInTheDocument();

  userEvent.click(option('a sorti'));
  userEvent.click(screen.getByRole('button', { name: /check again/i }));
  expect(screen.getByText(/très bien/i)).toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('With a hint')).toBeInTheDocument();
});

test('reveals the correct form after a second miss', () => {
  startGame();
  userEvent.click(option('est sortie'));
  userEvent.click(check());
  userEvent.click(screen.getByRole('button', { name: /check again/i }));

  expect(screen.getByText(/here’s the sentence/i)).toBeInTheDocument();
  expect(option('a sorti')).toBeDisabled();
  expect(option('est sortie')).toBeDisabled();
  userEvent.click(screen.getByRole('button', { name: /see how it went/i }));
  expect(screen.getByText('To review')).toBeInTheDocument();
});

test('every choice question has two distinct options containing the answer', () => {
  expect(new Set(choiceQuestions.map(question => question.id)).size).toBe(choiceQuestions.length);
  expect(choiceQuestions).toHaveLength(8);
  for (const question of choiceQuestions) {
    expect(new Set(question.options).size).toBe(2);
    expect(question.options).toContain(question.answer);
  }
});
