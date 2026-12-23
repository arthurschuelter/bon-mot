import { useReducer } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import LanguageSwitcher from '../../../components/LanguageSwitcher';
import Sidebar from '../../../components/Sidebar';
import * as L from '../../../components/Layout.styles';
import { fillQuestions } from '../../../data/passeComposeFill';
import type { FillQuestion } from '../../../data/passeComposeFill';
import { topicPath } from '../../../data/topics';
import type { Topic } from '../../../data/topics';
import { useI18n } from '../../../i18n';
import * as S from './PasseComposeFillGame.styles';

type Outcome = 'first' | 'second' | 'missed';
type Status = 'building' | 'hint' | 'correct' | 'revealed';

interface State {
  phase: 'intro' | 'playing' | 'done';
  questions: FillQuestion[];
  index: number;
  value: string;
  status: Status;
  outcomes: Outcome[];
}

type Action =
  | { type: 'start'; questions: FillQuestion[] }
  | { type: 'input'; value: string }
  | { type: 'check'; fallbackHint: string }
  | { type: 'next' };

const initialState: State = { phase: 'intro', questions: [], index: 0, value: '', status: 'building', outcomes: [] };

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function normalizeAnswer(value: string) {
  return value
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?]+$/g, '');
}

const isCorrect = (question: FillQuestion, value: string) => {
  const input = normalizeAnswer(value);
  return question.answers.some((answer) => normalizeAnswer(answer) === input);
};

function reducer(state: State, action: Action): State {
  const question = state.questions[state.index];
  const locked = state.status === 'correct' || state.status === 'revealed';

  switch (action.type) {
    case 'start':
      return { ...initialState, phase: 'playing', questions: action.questions };
    case 'input':
      if (locked) return state;
      return { ...state, value: action.value };
    case 'check': {
      if (locked || !state.value.trim()) return state;
      if (isCorrect(question, state.value)) {
        return {
          ...state,
          status: 'correct',
          value: question.answers[0],
          outcomes: [...state.outcomes, state.status === 'hint' ? 'second' : 'first']
        };
      }
      if (state.status === 'building') return { ...state, status: 'hint' };
      return {
        ...state,
        status: 'revealed',
        value: question.answers[0],
        outcomes: [...state.outcomes, 'missed']
      };
    }
    case 'next':
      if (!locked) return state;
      if (state.index + 1 >= state.questions.length) return { ...state, phase: 'done' };
      return { ...state, index: state.index + 1, value: '', status: 'building' };
  }
}

const fullSentence = (question: FillQuestion) => question.prompt.replace('___', question.answers[0]).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+([?.!])/g, '$1').replace(/\s+/g, ' ').trim();

interface PasseComposeFillGameProps {
  topic: Topic;
  questions?: FillQuestion[];
  roundLength?: number;
}

export default function PasseComposeFillGame({ topic, questions = fillQuestions, roundLength = 8 }: PasseComposeFillGameProps) {
  const { copy } = useI18n();
  const [state, dispatch] = useReducer(reducer, initialState);
  const topicCopy = copy.catalog.topics[topic.slug];
  const total = Math.min(roundLength, questions.length);
  const start = () => dispatch({ type: 'start', questions: shuffle(questions).slice(0, total) });

  return (
    <L.AppShell>
      <Sidebar />
      <L.MainContent>
        <L.Topbar>
          <L.Breadcrumb><a href="/">{copy.common.practiceRoom}</a> <span>/</span> <strong>{topicCopy.title.toLocaleUpperCase()}</strong></L.Breadcrumb>
          <L.TopbarTools>
            <LanguageSwitcher />
            <S.BackLink href={topicPath(topic.slug)}>{copy.common.backLink(topicCopy.title)}</S.BackLink>
          </L.TopbarTools>
        </L.Topbar>
        <S.Page>
          {state.phase === 'intro' && <Intro total={total} onStart={start} />}
          {state.phase === 'playing' && <Playing state={state} dispatch={dispatch} />}
          {state.phase === 'done' && <Done state={state} onRestart={start} topic={topic} />}
        </S.Page>
      </L.MainContent>
    </L.AppShell>
  );
}

function Intro({ total, onStart }: { total: number; onStart: () => void }) {
  const { copy } = useI18n();

  return (
    <section aria-labelledby="pcf-title">
      <L.Eyebrow><L.EyebrowLine /> {copy.passeComposeFill.eyebrow}</L.Eyebrow>
      <S.Title id="pcf-title">{copy.passeComposeFill.titleLead} <em>{copy.passeComposeFill.titleEmphasis}</em></S.Title>
      <S.Lead>{copy.passeComposeFill.lead}</S.Lead>
      <S.Steps>
        <li><span>01</span>{copy.passeComposeFill.steps.read}</li>
        <li><span>02</span>{copy.passeComposeFill.steps.type}</li>
        <li><span>03</span>{copy.passeComposeFill.steps.check}</li>
      </S.Steps>
      <S.Actions><S.PrimaryButton type="button" onClick={onStart}>{copy.passeComposeFill.start(total)}</S.PrimaryButton></S.Actions>
    </section>
  );
}

function Playing({ state, dispatch }: { state: State; dispatch: (action: Action) => void }) {
  const { copy } = useI18n();
  const question = state.questions[state.index];
  const finished = state.status === 'correct' || state.status === 'revealed';
  const isLast = state.index + 1 === state.questions.length;
  const [before, after] = question.prompt.split('___');
  const hint = copy.passeComposeFill.hints[question.hintKey] ?? copy.passeComposeFill.fallbackHint;

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (finished) dispatch({ type: 'next' });
    else if (state.value.trim()) dispatch({ type: 'check', fallbackHint: copy.passeComposeFill.fallbackHint });
  };

  return (
    <section aria-labelledby="pcf-heading">
      <S.ProgressRow>
        <S.ProgressLabel id="pcf-heading">{copy.passeComposeFill.progress(state.index + 1, state.questions.length)}</S.ProgressLabel>
        <S.Dots aria-hidden="true">
          {state.questions.map((item, i) => <S.Dot key={item.id} $state={i < state.index ? 'done' : i === state.index ? 'current' : 'todo'} />)}
        </S.Dots>
      </S.ProgressRow>

      <S.Card>
        <S.PromptLabel>{copy.passeComposeFill.promptLabel}</S.PromptLabel>

        <S.Sentence>
          <span>{before}</span>
          <S.BlankInput
            type="text"
            value={state.value}
            onChange={(event: ChangeEvent<HTMLInputElement>) => dispatch({ type: 'input', value: event.target.value })}
            onKeyDown={handleKeyDown}
            disabled={finished}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-label={copy.passeComposeFill.answerLabel(state.index + 1)}
            placeholder={copy.passeComposeFill.placeholder}
            autoFocus
          />
          <span>{after}</span>
        </S.Sentence>
        {question.inversion && <S.Note>{copy.passeComposeFill.inversionNote}</S.Note>}

        <div aria-live="polite">
          {state.status === 'hint' && <S.Feedback $tone="hint"><strong>{copy.passeComposeFill.hintLabel}</strong> {hint} {copy.passeComposeFill.hintText}</S.Feedback>}
          {state.status === 'correct' && <S.Feedback $tone="correct"><strong>{copy.passeComposeFill.correctLabel}</strong> {fullSentence(question)}</S.Feedback>}
          {state.status === 'revealed' && <S.Feedback $tone="revealed"><strong>{copy.passeComposeFill.revealedLabel}</strong> {fullSentence(question)}<span>{hint}</span></S.Feedback>}
        </div>

        <S.Actions>
          {finished
            ? <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'next' })} autoFocus>{isLast ? copy.common.seeHowItWent : copy.passeComposeFill.nextSentence}</S.PrimaryButton>
            : <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'check', fallbackHint: copy.passeComposeFill.fallbackHint })} disabled={!state.value.trim()}>{state.status === 'hint' ? copy.common.checkAgain : copy.common.check}</S.PrimaryButton>}
        </S.Actions>
      </S.Card>
    </section>
  );
}

function Done({ state, onRestart, topic }: { state: State; onRestart: () => void; topic: Topic }) {
  const { copy } = useI18n();
  const topicCopy = copy.catalog.topics[topic.slug];
  const first = state.outcomes.filter((o) => o === 'first').length;
  const second = state.outcomes.filter((o) => o === 'second').length;
  const outcomeLabels: Record<Outcome, string> = {
    first: copy.common.results.firstTry,
    second: copy.common.results.withHint,
    missed: copy.common.results.toReview
  };

  return (
    <section aria-labelledby="pcf-done">
      <L.Eyebrow><L.EyebrowLine /> {copy.passeComposeFill.doneEyebrow}</L.Eyebrow>
      <S.Title id="pcf-done"><em>{copy.passeComposeFill.doneTitle}</em></S.Title>
      <S.Lead>{copy.passeComposeFill.doneLead(state.questions.length, first, second)}</S.Lead>
      <S.Review>
        {state.questions.map((question, i) => (
          <li key={question.id}>
            <span>{fullSentence(question)}</span>
            <S.OutcomeTag $outcome={state.outcomes[i]}>{outcomeLabels[state.outcomes[i]]}</S.OutcomeTag>
          </li>
        ))}
      </S.Review>
      <S.Actions>
        <S.PrimaryButton type="button" onClick={onRestart}>{copy.common.practiceAgain}</S.PrimaryButton>
        <S.SecondaryLink href={topicPath(topic.slug)}>{copy.common.backToTopic(topicCopy.title)}</S.SecondaryLink>
      </S.Actions>
    </section>
  );
}
