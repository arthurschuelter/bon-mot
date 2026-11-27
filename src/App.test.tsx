import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

afterEach(() => {
  window.history.replaceState(null, '', '/');
  jest.restoreAllMocks();
});

test('renders the French practice homepage', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /make french second nature/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /choose a topic/i })).toBeInTheDocument();
});

test('lists topic hubs and filters them by category', () => {
  render(<App />);

  const catalog = within(screen.getByRole('region', { name: /choose a topic/i }));
  const passeCompose = catalog.getByRole('link', { name: /^open passé composé$/i });
  expect(passeCompose).toHaveAttribute('href', '/topics/passe-compose');
  expect(passeCompose).toHaveTextContent('2 games');
  expect(catalog.getAllByRole('link')).toHaveLength(6);
  expect(catalog.getAllByRole('link').every(link => link.getAttribute('href')?.startsWith('/topics/'))).toBe(true);

  const grammar = catalog.getByRole('button', { name: /grammar/i });
  userEvent.click(grammar);
  expect(grammar).toHaveAttribute('aria-pressed', 'true');
  expect(passeCompose).not.toBeInTheDocument();
  expect(catalog.getByRole('link', { name: /open adjective agreement/i })).toHaveAttribute('href', '/topics/agreement');
  expect(catalog.getAllByRole('link')).toHaveLength(2);

  userEvent.click(catalog.getByRole('button', { name: /all topics/i }));
  expect(catalog.getAllByRole('link')).toHaveLength(6);
});

test('the Passé composé topic lists both of its games', () => {
  window.history.replaceState(null, '', '/topics/passe-compose');
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: 'Passé composé' })).toBeInTheDocument();
  const breadcrumb = within(screen.getByRole('navigation', { name: /breadcrumb/i }));
  expect(breadcrumb.getByRole('link', { name: /practice room/i })).toHaveAttribute('href', '/');

  const catalog = within(screen.getByRole('region', { name: /choose a game/i }));
  expect(catalog.getByRole('link', { name: /open the passé composé/i })).toHaveAttribute('href', '/games/passe-compose');
  expect(catalog.getByRole('link', { name: /open fill in yesterday/i })).toHaveAttribute('href', '/games/passe-compose-match');
  expect(catalog.getAllByRole('link')).toHaveLength(2);
});

test.each([
  ['/games/passe-compose', 'The passé composé', 'Passé composé', '/topics/passe-compose'],
  ['/games/passe-compose-match', 'Fill in yesterday', 'Passé composé', '/topics/passe-compose'],
  ['/games/imparfait', 'Imparfait or not?', 'Imparfait', '/topics/imparfait']
])('opens %s directly and links back to its topic', (path, title, topic, topicUrl) => {
  window.history.replaceState(null, '', path);
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: `← Back to ${topic}` })).toHaveAttribute('href', topicUrl);
});

test('an unknown topic links back to the practice room', () => {
  window.history.replaceState(null, '', '/topics/unknown');
  render(<App />);

  expect(screen.getByText("We couldn't find that topic.")).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /back to the practice room/i })).toHaveAttribute('href', '/');
});

test('shows New on the topic page only during the first week after a game was created', () => {
  window.history.replaceState(null, '', '/topics/passe-compose');
  const createdAt = new Date('2026-11-02T10:35:40-03:00').getTime();
  const now = jest.spyOn(Date, 'now');
  now.mockReturnValue(createdAt - 1);
  const { rerender } = render(<App />);
  expect(screen.queryByText('New')).not.toBeInTheDocument();

  now.mockReturnValue(createdAt + 7 * 24 * 60 * 60 * 1000 - 1);
  rerender(<App />);
  expect(screen.getAllByText('New')).toHaveLength(1);
  expect(screen.getByRole('link', { name: /open the passé composé, new/i })).toBeInTheDocument();

  now.mockReturnValue(createdAt + 7 * 24 * 60 * 60 * 1000);
  rerender(<App />);
  expect(screen.queryByText('New')).not.toBeInTheDocument();
});
