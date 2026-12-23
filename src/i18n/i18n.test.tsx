import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { I18nProvider, locales, messages } from './index';

function renderApp() {
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  document.documentElement.lang = 'en';
});

test('starts in English and offers every supported language', () => {
  renderApp();

  expect(screen.getByRole('heading', { name: /make french second nature/i })).toBeInTheDocument();
  const switcher = screen.getByRole('group', { name: 'Language' });
  expect(within(switcher).getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
  expect(within(switcher).getByRole('button', { name: 'Português' })).toBeInTheDocument();
  expect(within(switcher).getByRole('button', { name: 'Français' })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('en');
});

test('switches the interface to Portuguese and remembers the choice', () => {
  renderApp();

  userEvent.click(screen.getByRole('button', { name: 'Português' }));

  expect(screen.getByRole('heading', { name: /deixe o francês na ponta da língua/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Português' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Recolher barra lateral' })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('button', { name: /todos os tópicos/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Abrir Passé composé' })).toHaveTextContent('2 jogos');
  expect(document.documentElement.lang).toBe('pt');
  expect(document.title).toBe('Bon Mot — Prática de francês, um joguinho de cada vez');
  expect(window.localStorage.getItem('bon-mot.locale')).toBe('pt');
});

test('switches the interface to French, including game instructions', () => {
  window.history.replaceState(null, '', '/games/passe-compose');
  renderApp();

  userEvent.click(screen.getByRole('button', { name: 'Français' }));

  expect(screen.getByRole('heading', { level: 1, name: /le passé composé/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: '← Retour à Passé composé' })).toHaveAttribute('href', '/topics/passe-compose');
  userEvent.click(screen.getByRole('button', { name: /commencer · 8 phrases/i }));
  expect(screen.getByText(/phrase 1 sur 8/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Vérifier' })).toBeDisabled();
  expect(document.documentElement.lang).toBe('fr');
});

test('translates catalog copy on a topic page', () => {
  window.history.replaceState(null, '', '/topics/passe-compose');
  renderApp();

  userEvent.click(screen.getByRole('button', { name: 'Português' }));

  expect(screen.getByRole('heading', { level: 1, name: 'Passé composé' })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Trilha de navegação' })).toHaveTextContent('SALA DE PRÁTICA');
  const catalog = within(screen.getByRole('region', { name: /escolha um jogo/i }));
  expect(catalog.getByRole('link', { name: /abrir o passé composé/i })).toHaveAttribute('href', '/games/passe-compose');
  expect(catalog.getByRole('link', { name: /abrir complete o dia de ontem/i })).toHaveAttribute('href', '/games/passe-compose-match');
});

test('translates the grammar library', () => {
  window.history.replaceState(null, '', '/library');
  renderApp();

  userEvent.click(screen.getByRole('button', { name: 'Português' }));

  expect(screen.getByRole('heading', { level: 1, name: /biblioteca de gramática/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Abrir a ficha de Passé composé' })).toHaveAttribute('href', '/library/passe-compose');
  const navigation = within(screen.getByRole('navigation', { name: 'Navegação principal' }));
  expect(navigation.getByRole('link', { name: 'Gramática' })).toHaveAttribute('aria-current', 'page');
});

test('translates a grammar reference entry', () => {
  window.history.replaceState(null, '', '/library/passe-compose');
  renderApp();

  userEvent.click(screen.getByRole('button', { name: 'Português' }));

  expect(screen.getByRole('heading', { level: 1, name: 'Passé composé' })).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Pontos principais' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Praticar Passé composé' })).toHaveAttribute('href', '/topics/passe-compose');
  expect(screen.getByRole('link', { name: /voltar à biblioteca de gramática/i })).toHaveAttribute('href', '/library');
});

test('translates the vocabulary library', () => {
  window.history.replaceState(null, '', '/vocabulary');
  renderApp();

  userEvent.click(screen.getByRole('button', { name: 'Português' }));

  expect(screen.getByRole('heading', { level: 1, name: /biblioteca de vocabulário/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Abrir Dia a dia' })).toHaveAttribute('href', '/vocabulary/everyday-life');
  const navigation = within(screen.getByRole('navigation', { name: 'Navegação principal' }));
  expect(navigation.getByRole('link', { name: 'Vocabulário' })).toHaveAttribute('aria-current', 'page');
});

test('restores a stored language on the next visit', () => {
  window.localStorage.setItem('bon-mot.locale', 'fr');
  renderApp();

  expect(screen.getByRole('heading', { name: /faites du français une seconde nature/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Français' })).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement.lang).toBe('fr');
});

test('every locale exposes the same message keys', () => {
  const flatten = (value: unknown, prefix = ''): string[] => {
    if (typeof value !== 'object' || value === null) return [prefix];
    return Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key));
  };

  const englishKeys = flatten(messages.en).sort();
  for (const locale of locales) {
    expect(flatten(messages[locale]).sort()).toEqual(englishKeys);
  }
});
