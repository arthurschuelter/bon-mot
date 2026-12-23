import { useReducer } from 'react';
import LanguageSwitcher from '../../../components/LanguageSwitcher';
import Sidebar from '../../../components/Sidebar';
import * as L from '../../../components/Layout.styles';
import { choiceQuestions } from '../../../data/passeComposeChoice';
import type { ChoiceQuestion } from '../../../data/passeComposeChoice';
import { topicPath } from '../../../data/topics';
import type { Topic } from '../../../data/topics';
import { useI18n } from '../../../i18n';
import * as S from './PasseComposeChoiceGame.styles';

type Outcome = 'first' | 'second' | 'missed';
type Status = 'building' | 'hint' | 'correct' | 'revealed';

interface State {
  phase: 'intro' | 'playing' | 'done';
  questions: ChoiceQuestion[];
  index: number;
  selected: string | null;
  status: Status;
  outcomes: Outcome[];
}

type Action =
  | { type: 'start'; questions: ChoiceQuestion[] }
  | { type: 'select'; option: string }
  | { type: 'check'; fallbackHint: string }
  | { type: 'next' };

const initialState: State = { phase: 'intro', questions: [], index: 0, selected: null, status: 'building', outcomes: [] };

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function reducer(state: State, action: Action): State {
  const question = state.questions[state.index];
  const locked = state.status === 'correct' || state.status === 'revealed';

  switch (action.type) {
    case 'start':
      return { ...initialState, phase: 'playing', questions: action.questions };
    case 'select':
      if (locked) return state;
      return { ...state, selected: action.option };
    case 'check': {
      if (locked || !state.selected) return state;
      if (state.selected === question.answer) {
        return {
          ...state,
          status: 'correct',
          outcomes: [...state.outcomes, state.status === 'hint' ? 'second' : 'first']
        };
      }
      if (state.status === 'building') return { ...state, status: 'hint' };
      return {
        ...state,
        status: 'revealed',
        selected: question.answer,
        outcomes: [...state.outcomes, 'missed']
      };
    }
    case 'next':
      if (!locked) return state;
      if (state.index + 1 >= state.questions.length) return { ...state, phase: 'done' };
      return { ...state, index: state.index + 1, selected: null, status: 'building' };
  }
}

const fullSentence = (question: ChoiceQuestion) => question.prompt.replace('___', question.answer);

interface PasseComposeChoiceGameProps {
  topic: Topic;
  questions?: ChoiceQuestion[];
  roundLength?: number;
}

export default function PasseComposeChoiceGame({ topic, questions = choiceQuestions, roundLength = 8 }: PasseComposeChoiceGameProps) {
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
    <section aria-labelledby="pcc-title">
      <L.Eyebrow><L.EyebrowLine /> {copy.passeComposeChoice.eyebrow}</L.Eyebrow>
      <S.Title id="pcc-title">{copy.passeComposeChoice.titleLead} <em>{copy.passeComposeChoice.titleEmphasis}</em></S.Title>
      <S.Lead>{copy.passeComposeChoice.lead}</S.Lead>
      <S.Steps>
        <li><span>01</span>{copy.passeComposeChoice.steps.read}</li>
        <li><span>02</span>{copy.passeComposeChoice.steps.choose}</li>
        <li><span>03</span>{copy.passeComposeChoice.steps.check}</li>
      </S.Steps>
      <S.Actions><S.PrimaryButton type="button" onClick={onStart}>{copy.passeComposeChoice.start(total)}</S.PrimaryButton></S.Actions>
    </section>
  );
}

function Playing({ state, dispatch }: { state: State; dispatch: (action: Action) => void }) {
  const { copy } = useI18n();
  const question = state.questions[state.index];
  const finished = state.status === 'correct' || state.status === 'revealed';
  const isLast = state.index + 1 === state.questions.length;
  const hint = copy.passeComposeChoice.hints[question.hintKey] ?? copy.passeComposeChoice.fallbackHint;

  return (
    <section aria-labelledby="pcc-heading">
      <S.ProgressRow>
        <S.ProgressLabel id="pcc-heading">{copy.passeComposeChoice.progress(state.index + 1, state.questions.length)}</S.ProgressLabel>
        <S.Dots aria-hidden="true">
          {state.questions.map((item, i) => <S.Dot key={item.id} $state={i < state.index ? 'done' : i === state.index ? 'current' : 'todo'} />)}
        </S.Dots>
      </S.ProgressRow>

      <S.Card>
        <S.PromptLabel>{copy.passeComposeChoice.promptLabel}</S.PromptLabel>
        <S.Prompt>{question.prompt}</S.Prompt>

        <S.Options role="group" aria-label={copy.passeComposeChoice.optionGroup}>
          {question.options.map((option) => (
            <S.OptionButton
              key={option}
              type="button"
              $selected={state.selected === option}
              $correct={finished && option === question.answer}
              aria-pressed={state.selected === option}
              aria-label={copy.passeComposeChoice.optionLabel(question.prompt, option)}
              disabled={finished}
              onClick={() => dispatch({ type: 'select', option })}
            >
              {option}
            </S.OptionButton>
          ))}
        </S.Options>

        <div aria-live="polite">
          {state.status === 'hint' && <S.Feedback $tone="hint"><strong>{copy.passeComposeChoice.hintLabel}</strong> {hint} {copy.passeComposeChoice.hintText}</S.Feedback>}
          {state.status === 'correct' && <S.Feedback $tone="correct"><strong>{copy.passeComposeChoice.correctLabel}</strong> {fullSentence(question)}</S.Feedback>}
          {state.status === 'revealed' && <S.Feedback $tone="revealed"><strong>{copy.passeComposeChoice.revealedLabel}</strong> {fullSentence(question)}<span>{hint}</span></S.Feedback>}
        </div>

        <S.Actions>
          {finished
            ? <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'next' })} autoFocus>{isLast ? copy.common.seeHowItWent : copy.passeComposeChoice.nextSentence}</S.PrimaryButton>
            : <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'check', fallbackHint: copy.passeComposeChoice.fallbackHint })} disabled={!state.selected}>{state.status === 'hint' ? copy.common.checkAgain : copy.common.check}</S.PrimaryButton>}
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
    <section aria-labelledby="pcc-done">
      <L.Eyebrow><L.EyebrowLine /> {copy.passeComposeChoice.doneEyebrow}</L.Eyebrow>
      <S.Title id="pcc-done"><em>{copy.passeComposeChoice.doneTitle}</em></S.Title>
      <S.Lead>{copy.passeComposeChoice.doneLead(state.questions.length, first, second)}</S.Lead>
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
