import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { I18nProvider } from './i18n';

const renderApp = () => render(
  <I18nProvider>
    <App />
  </I18nProvider>
);

afterEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  document.documentElement.lang = 'en';
  document.documentElement.classList.remove('sidebar-collapsed');
  jest.restoreAllMocks();
});

test('renders the French practice homepage', () => {
  renderApp();

  expect(screen.getByRole('heading', { name: /make french second nature/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /choose a topic/i })).toBeInTheDocument();
});

test('collapses and expands the sidebar and remembers the choice', () => {
  const { unmount } = renderApp();

  const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(document.documentElement).not.toHaveClass('sidebar-collapsed');

  userEvent.click(toggle);
  expect(screen.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute('aria-expanded', 'false');
  expect(document.documentElement).toHaveClass('sidebar-collapsed');
  expect(window.localStorage.getItem('bon-mot.sidebar-collapsed')).toBe('true');

  unmount();
  renderApp();
  expect(screen.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute('aria-expanded', 'false');
  expect(document.documentElement).toHaveClass('sidebar-collapsed');

  userEvent.click(screen.getByRole('button', { name: 'Expand sidebar' }));
  expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toHaveAttribute('aria-expanded', 'true');
  expect(window.localStorage.getItem('bon-mot.sidebar-collapsed')).toBe('false');
});

test('lists topic hubs and filters them by category', () => {
  renderApp();

  const catalog = within(screen.getByRole('region', { name: /choose a topic/i }));
  const passeCompose = catalog.getByRole('link', { name: /^open passé composé$/i });
  expect(passeCompose).toHaveAttribute('href', '/topics/passe-compose');
  expect(passeCompose).toHaveTextContent('6 games');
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

test('opens the grammar library and links each reference to its entry page', () => {
  window.history.replaceState(null, '', '/library');
  renderApp();

  expect(screen.getByRole('heading', { level: 1, name: /grammar library/i })).toBeInTheDocument();

  const navigation = within(screen.getByRole('navigation', { name: /main navigation/i }));
  const libraryLink = navigation.getByRole('link', { name: /grammar library/i });
  expect(libraryLink).toHaveAttribute('href', '/library');
  expect(libraryLink).toHaveAttribute('aria-current', 'page');
  expect(navigation.getByRole('link', { name: /practice room/i })).not.toHaveAttribute('aria-current');

  const library = within(screen.getByRole('region', { name: /browse the reference/i }));
  expect(library.getAllByRole('link')).toHaveLength(6);
  expect(library.getByRole('link', { name: /open the passé composé reference/i })).toHaveAttribute('href', '/library/passe-compose');
});

test('opens a dedicated grammar reference entry page with a link to practice', () => {
  window.history.replaceState(null, '', '/library/passe-compose');
  renderApp();

  expect(screen.getByRole('heading', { level: 1, name: 'Passé composé' })).toBeInTheDocument();
  const navigation = within(screen.getByRole('navigation', { name: /main navigation/i }));
  expect(navigation.getByRole('link', { name: /grammar library/i })).toHaveAttribute('aria-current', 'page');

  const breadcrumb = within(screen.getByRole('navigation', { name: /breadcrumb/i }));
  expect(breadcrumb.getByRole('link', { name: /grammar library/i })).toHaveAttribute('href', '/library');

  const points = within(screen.getByRole('region', { name: /key points/i }));
  expect(points.getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByText('subject + avoir / être + past participle')).toBeInTheDocument();
  expect(screen.getByText('Yesterday I finished my book.')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /full reference/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: /irregular past participles/i })).toBeInTheDocument();
  expect(screen.getAllByRole('columnheader', { name: 'Past participle' })).toHaveLength(2);
  expect(screen.getByText('acquérir')).toBeInTheDocument();
  expect(screen.getByText('se sont levés / levées')).toBeInTheDocument();
  expect(screen.getByText('Est-ce que tu t’es reposé ?')).toBeInTheDocument();
  expect(screen.getByText('les sous-titres (m.)')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /practice passé composé/i })).toHaveAttribute('href', '/topics/passe-compose');
  expect(screen.getByRole('link', { name: /back to the grammar library/i })).toHaveAttribute('href', '/library');
});

test('shows a not-found screen for an unknown grammar reference entry', () => {
  window.history.replaceState(null, '', '/library/unknown');
  renderApp();

  expect(screen.getByText("We couldn't find that reference entry.")).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /back to the grammar library/i })).toHaveAttribute('href', '/library');
});

test('opens the vocabulary library and links each category to its page', () => {
  window.history.replaceState(null, '', '/vocabulary');
  renderApp();

  expect(screen.getByRole('heading', { level: 1, name: /vocabulary library/i })).toBeInTheDocument();

  const navigation = within(screen.getByRole('navigation', { name: /main navigation/i }));
  const vocabularyLink = navigation.getByRole('link', { name: /vocabulary/i });
  expect(vocabularyLink).toHaveAttribute('href', '/vocabulary');
  expect(vocabularyLink).toHaveAttribute('aria-current', 'page');

  const vocabulary = within(screen.getByRole('region', { name: /choose a theme/i }));
  expect(vocabulary.getAllByRole('link')).toHaveLength(6);
  expect(vocabulary.getByRole('link', { name: /open everyday life/i })).toHaveAttribute('href', '/vocabulary/everyday-life');
});

test('shows an empty vocabulary category with a way back', () => {
  window.history.replaceState(null, '', '/vocabulary/food-and-drink');
  renderApp();

  expect(screen.getByRole('heading', { level: 1, name: 'Food & drink' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /words are on their way/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /back to vocabulary/i })).toHaveAttribute('href', '/vocabulary');
});

test('the Passé composé topic lists all six of its games', () => {
  window.history.replaceState(null, '', '/topics/passe-compose');
  renderApp();

  expect(screen.getByRole('heading', { level: 1, name: 'Passé composé' })).toBeInTheDocument();
  const breadcrumb = within(screen.getByRole('navigation', { name: /breadcrumb/i }));
  expect(breadcrumb.getByRole('link', { name: /practice room/i })).toHaveAttribute('href', '/');

  const catalog = within(screen.getByRole('region', { name: /choose a game/i }));
  expect(catalog.getByRole('link', { name: /open the passé composé/i })).toHaveAttribute('href', '/games/passe-compose');
  expect(catalog.getByRole('link', { name: /open fill in yesterday/i })).toHaveAttribute('href', '/games/passe-compose-match');
  expect(catalog.getByRole('link', { name: /open complete the verb/i })).toHaveAttribute('href', '/games/passe-compose-fill');
  expect(catalog.getByRole('link', { name: /open avoir or être/i })).toHaveAttribute('href', '/games/passe-compose-choice');
  expect(catalog.getByRole('link', { name: /open translate yesterday/i })).toHaveAttribute('href', '/games/passe-compose-translate');
  expect(catalog.getByRole('link', { name: /open match the halves/i })).toHaveAttribute('href', '/games/passe-compose-halves');
  expect(catalog.getAllByRole('link')).toHaveLength(6);
});

test.each([
  ['/games/passe-compose', 'The passé composé', 'Passé composé', '/topics/passe-compose'],
  ['/games/passe-compose-match', 'Fill in yesterday', 'Passé composé', '/topics/passe-compose'],
  ['/games/passe-compose-fill', 'Complete the verb', 'Passé composé', '/topics/passe-compose'],
  ['/games/passe-compose-choice', 'Avoir or être?', 'Passé composé', '/topics/passe-compose'],
  ['/games/passe-compose-translate', 'Translate yesterday', 'Passé composé', '/topics/passe-compose'],
  ['/games/passe-compose-halves', 'Match the halves', 'Passé composé', '/topics/passe-compose']
])('opens %s directly and links back to its topic', (path, title, topic, topicUrl) => {
  window.history.replaceState(null, '', path);
  renderApp();

  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: `← Back to ${topic}` })).toHaveAttribute('href', topicUrl);
});

test.each([
  ['/topics/unknown', "We couldn't find that topic."],
  ['/games/imparfait', "We couldn't find that practice."]
])('%s shows the not-found screen and links back to the practice room', (path, message) => {
  window.history.replaceState(null, '', path);
  renderApp();

  expect(screen.getByText(message)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /back to the practice room/i })).toHaveAttribute('href', '/');
});

test('shows New on the topic page only during the first week after a game was created', () => {
  window.history.replaceState(null, '', '/topics/passe-compose');
  const createdAt = new Date('2026-11-02T10:35:40-03:00').getTime();
  const now = jest.spyOn(Date, 'now');
  now.mockReturnValue(createdAt - 1);
  const { rerender } = renderApp();
  expect(screen.queryByText('New')).not.toBeInTheDocument();

  now.mockReturnValue(createdAt + 7 * 24 * 60 * 60 * 1000 - 1);
  rerender(<I18nProvider><App /></I18nProvider>);
  expect(screen.getAllByText('New')).toHaveLength(1);
  expect(screen.getByRole('link', { name: /open the passé composé, new/i })).toBeInTheDocument();

  now.mockReturnValue(createdAt + 7 * 24 * 60 * 60 * 1000);
  rerender(<I18nProvider><App /></I18nProvider>);
  expect(screen.queryByText('New')).not.toBeInTheDocument();
});
