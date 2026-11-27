import { useReducer } from 'react';
import '../../../App.css';
import Sidebar from '../../../components/Sidebar';
import { passeComposeQuestions } from '../../../data/passeCompose';
import type { PasseComposeQuestion } from '../../../data/passeCompose';
import { topicPath } from '../../../data/topics';
import type { Topic } from '../../../data/topics';
import * as S from './PasseComposeGame.styles';

type TileKind = 'helper' | 'participle';
interface Tile { text: string; kind: TileKind }
interface Round { question: PasseComposeQuestion; tiles: Tile[] }
type Slots = [Tile | null, Tile | null];
// building: first attempt · hint: second attempt after a hint · correct/revealed: sentence finished
type Status = 'building' | 'hint' | 'correct' | 'revealed';
type Outcome = 'first' | 'second' | 'missed';

interface State {
  phase: 'intro' | 'playing' | 'done';
  rounds: Round[];
  index: number;
  slots: Slots;
  status: Status;
  hint: string | null;
  outcomes: Outcome[];
}

type Action =
  | { type: 'start'; rounds: Round[] }
  | { type: 'place'; tile: Tile }
  | { type: 'remove'; slot: 0 | 1 }
  | { type: 'check' }
  | { type: 'next' };

const emptySlots: Slots = [null, null];
const initialState: State = { phase: 'intro', rounds: [], index: 0, slots: emptySlots, status: 'building', hint: null, outcomes: [] };
const slotLabels = ['subject + helper', 'past participle'] as const;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function dealRounds(pool: PasseComposeQuestion[], length: number): Round[] {
  return shuffle(pool).slice(0, length).map((question) => ({
    question,
    tiles: shuffle<Tile>([
      { text: question.helper, kind: 'helper' },
      { text: question.wrongHelper, kind: 'helper' },
      { text: question.participle, kind: 'participle' },
      { text: question.wrongParticiple, kind: 'participle' }
    ])
  }));
}

function hintFor(question: PasseComposeQuestion, [helper, participle]: Slots): string {
  if (helper?.kind !== 'helper' || participle?.kind !== 'participle') return 'Start with the subject and its helper verb, then add the past participle.';
  const hints: string[] = [];
  if (helper.text !== question.helper) hints.push(question.helperHint);
  if (participle.text !== question.participle) hints.push(question.participleHint);
  return hints.join(' ');
}

function reducer(state: State, action: Action): State {
  const round = state.rounds[state.index];
  const locked = state.status === 'correct' || state.status === 'revealed';

  switch (action.type) {
    case 'start':
      return { ...initialState, phase: 'playing', rounds: action.rounds };
    case 'place': {
      if (locked) return state;
      const free = state.slots.indexOf(null);
      if (free === -1) return state;
      const slots: Slots = [...state.slots];
      slots[free] = action.tile;
      return { ...state, slots };
    }
    case 'remove': {
      if (locked) return state;
      const slots: Slots = [...state.slots];
      slots[action.slot] = null;
      return { ...state, slots };
    }
    case 'check': {
      if (locked || state.slots.includes(null)) return state;
      const [helper, participle] = state.slots;
      const correct = helper?.text === round.question.helper && participle?.text === round.question.participle;
      if (correct) return { ...state, status: 'correct', hint: null, outcomes: [...state.outcomes, state.status === 'hint' ? 'second' : 'first'] };
      const hint = hintFor(round.question, state.slots);
      if (state.status === 'building') return { ...state, status: 'hint', hint };
      return {
        ...state,
        status: 'revealed',
        hint: [round.question.helperHint, round.question.participleHint].join(' '),
        slots: [{ text: round.question.helper, kind: 'helper' }, { text: round.question.participle, kind: 'participle' }],
        outcomes: [...state.outcomes, 'missed']
      };
    }
    case 'next':
      if (!locked) return state;
      if (state.index + 1 >= state.rounds.length) return { ...state, phase: 'done' };
      return { ...state, index: state.index + 1, slots: emptySlots, status: 'building', hint: null };
  }
}

const fullSentence = (q: PasseComposeQuestion) => `${q.before} ${q.helper} ${q.participle} ${q.after}`;

interface PasseComposeGameProps {
  topic: Topic;
  questions?: PasseComposeQuestion[];
  roundLength?: number;
}

export default function PasseComposeGame({ topic, questions = passeComposeQuestions, roundLength = 8 }: PasseComposeGameProps) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const total = Math.min(roundLength, questions.length);
  const start = () => dispatch({ type: 'start', rounds: dealRounds(questions, total) });

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><a href="/">PRACTICE ROOM</a> <span>/</span> <strong>PASSÉ COMPOSÉ</strong></div>
          <S.BackLink href={topicPath(topic.slug)}>← Back to {topic.title}</S.BackLink>
        </header>
        <S.Page>
          {state.phase === 'intro' && <Intro total={total} onStart={start} />}
          {state.phase === 'playing' && <Playing state={state} dispatch={dispatch} />}
          {state.phase === 'done' && <Done rounds={state.rounds} outcomes={state.outcomes} onRestart={start} topic={topic} />}
        </S.Page>
      </main>
    </div>
  );
}

function Intro({ total, onStart }: { total: number; onStart: () => void }) {
  return (
    <section aria-labelledby="pc-title">
      <div className="eyebrow"><span className="eyebrow-line" /> PAST TENSES · A2</div>
      <S.Title id="pc-title">The <em>passé composé</em></S.Title>
      <S.Lead>Piece together yesterday. Each sentence is missing its verb: choose the subject with the right helper, <em>avoir</em> or <em>être</em>, then the past participle that fits.</S.Lead>
      <S.Steps>
        <li><span>01</span>Read the English sentence.</li>
        <li><span>02</span>Tap two tiles to fill the blanks, in order.</li>
        <li><span>03</span>Check it. A wrong answer earns a hint and a second try.</li>
      </S.Steps>
      <S.Actions><S.PrimaryButton type="button" onClick={onStart}>Start · {total} sentences</S.PrimaryButton></S.Actions>
    </section>
  );
}

function Playing({ state, dispatch }: { state: State; dispatch: (action: Action) => void }) {
  const { question, tiles } = state.rounds[state.index];
  const placed = state.slots.filter((tile): tile is Tile => tile !== null);
  const bank = tiles.filter((tile) => !placed.includes(tile));
  const finished = state.status === 'correct' || state.status === 'revealed';
  const isLast = state.index + 1 === state.rounds.length;

  return (
    <section aria-labelledby="pc-prompt">
      <S.ProgressRow>
        <S.ProgressLabel>Sentence {state.index + 1} of {state.rounds.length}</S.ProgressLabel>
        <S.Dots aria-hidden="true">
          {state.rounds.map((round, i) => <S.Dot key={round.question.id} $state={i < state.index ? 'done' : i === state.index ? 'current' : 'todo'} />)}
        </S.Dots>
      </S.ProgressRow>

      <S.Card>
        <S.PromptLabel>In French, please</S.PromptLabel>
        <S.Prompt id="pc-prompt">{question.prompt}</S.Prompt>

        <S.Sentence>
          <span>{question.before}</span>
          {state.slots.map((tile, i) => {
            const slot = i as 0 | 1;
            return tile ? (
              <S.Slot key={slot} type="button" $filled $final={finished} disabled={finished} onClick={() => dispatch({ type: 'remove', slot })} aria-label={finished ? tile.text : `Remove ${tile.text}`}>{tile.text}</S.Slot>
            ) : (
              <S.Slot key={slot} type="button" disabled aria-label={`Blank ${slot + 1}: ${slotLabels[slot]}`}><small>{slotLabels[slot]}</small></S.Slot>
            );
          })}
          <span>{question.after}</span>
        </S.Sentence>

        {!finished && (
          <S.Bank aria-label="Word tiles">
            {bank.map((tile) => <S.Tile key={tile.text} type="button" onClick={() => dispatch({ type: 'place', tile })} disabled={!state.slots.includes(null)}>{tile.text}</S.Tile>)}
          </S.Bank>
        )}

        <div aria-live="polite">
          {state.status === 'hint' && <S.Feedback $tone="hint"><strong>✳ Pas tout à fait.</strong> {state.hint} Change a tile and check again.</S.Feedback>}
          {state.status === 'correct' && <S.Feedback $tone="correct"><strong>✓ Très bien!</strong> {fullSentence(question)}</S.Feedback>}
          {state.status === 'revealed' && <S.Feedback $tone="revealed"><strong>Here's the sentence:</strong> {fullSentence(question)}<span>{state.hint}</span></S.Feedback>}
        </div>

        <S.Actions>
          {finished
            ? <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'next' })} autoFocus>{isLast ? 'See how it went' : 'Next sentence'}</S.PrimaryButton>
            : <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'check' })} disabled={state.slots.includes(null)}>{state.status === 'hint' ? 'Check again' : 'Check'}</S.PrimaryButton>}
        </S.Actions>
      </S.Card>
    </section>
  );
}

const outcomeLabels: Record<Outcome, string> = { first: 'First try', second: 'With a hint', missed: 'To review' };

function Done({ rounds, outcomes, onRestart, topic }: { rounds: Round[]; outcomes: Outcome[]; onRestart: () => void; topic: Topic }) {
  const first = outcomes.filter((o) => o === 'first').length;
  const second = outcomes.filter((o) => o === 'second').length;

  return (
    <section aria-labelledby="pc-done">
      <div className="eyebrow"><span className="eyebrow-line" /> PRACTICE COMPLETE</div>
      <S.Title id="pc-done"><em>Bien joué.</em></S.Title>
      <S.Lead>You built {rounds.length} sentences: {first} on the first try{second > 0 && `, ${second} after a hint`}. Here they are, all together.</S.Lead>
      <S.Review>
        {rounds.map((round, i) => (
          <li key={round.question.id}>
            <span>{fullSentence(round.question)}</span>
            <S.OutcomeTag $outcome={outcomes[i]}>{outcomeLabels[outcomes[i]]}</S.OutcomeTag>
          </li>
        ))}
      </S.Review>
      <S.Actions>
        <S.PrimaryButton type="button" onClick={onRestart}>Practice again</S.PrimaryButton>
        <S.SecondaryLink href={topicPath(topic.slug)}>Back to {topic.title}</S.SecondaryLink>
      </S.Actions>
    </section>
  );
}
