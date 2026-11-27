import { useEffect, useReducer, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import '../../../App.css';
import Sidebar from '../../../components/Sidebar';
import { matchSentences } from '../../../data/passeComposeMatch';
import type { MatchSentence } from '../../../data/passeComposeMatch';
import { topicPath } from '../../../data/topics';
import type { Topic } from '../../../data/topics';
import * as S from './PasseComposeMatchGame.styles';
import type { BlankState } from './PasseComposeMatchGame.styles';

// open: first attempt · hint: second attempt after a hint · correct/revealed: locked in
type SentenceStatus = 'open' | 'hint' | 'correct' | 'revealed';
type Outcome = 'first' | 'second' | 'missed';

interface State {
  phase: 'intro' | 'playing' | 'done';
  sentences: MatchSentence[];
  tiles: string[];
  placements: Record<string, string | null>;
  statuses: Record<string, SentenceStatus>;
  outcomes: Record<string, Outcome>;
  selected: string | null;
  checked: boolean;
}

type Action =
  | { type: 'start'; sentences: MatchSentence[]; tiles: string[] }
  | { type: 'select'; tile: string | null }
  | { type: 'place'; tile: string; sentenceId: string }
  | { type: 'remove'; sentenceId: string }
  | { type: 'check' }
  | { type: 'finish' };

const initialState: State = { phase: 'intro', sentences: [], tiles: [], placements: {}, statuses: {}, outcomes: {}, selected: null, checked: false };

const isLocked = (status: SentenceStatus | undefined) => status === 'correct' || status === 'revealed';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deal(pool: MatchSentence[], count: number, distractors: number) {
  const sentences = shuffle(pool).slice(0, count);
  const extras = shuffle(sentences).slice(0, distractors).map((s) => s.distractor);
  return { sentences, tiles: shuffle([...sentences.map((s) => s.answer), ...extras]) };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start': {
      const ids = action.sentences.map((s) => s.id);
      return {
        ...initialState,
        phase: 'playing',
        sentences: action.sentences,
        tiles: action.tiles,
        placements: Object.fromEntries(ids.map((id) => [id, null])),
        statuses: Object.fromEntries(ids.map((id) => [id, 'open' as const]))
      };
    }
    case 'select':
      return { ...state, selected: action.tile === state.selected ? null : action.tile };
    case 'place': {
      if (isLocked(state.statuses[action.sentenceId])) return state;
      // A tile lives in one place: lift it out of any other blank first.
      const placements = Object.fromEntries(Object.entries(state.placements).map(([id, tile]) => [id, tile === action.tile ? null : tile]));
      placements[action.sentenceId] = action.tile;
      return { ...state, placements, selected: null };
    }
    case 'remove':
      if (isLocked(state.statuses[action.sentenceId])) return state;
      return { ...state, placements: { ...state.placements, [action.sentenceId]: null } };
    case 'check': {
      const open = state.sentences.filter((s) => !isLocked(state.statuses[s.id]));
      if (open.length === 0 || open.some((s) => !state.placements[s.id])) return state;
      const placements = { ...state.placements };
      const statuses = { ...state.statuses };
      const outcomes = { ...state.outcomes };
      for (const s of open) {
        if (placements[s.id] === s.answer) {
          statuses[s.id] = 'correct';
          outcomes[s.id] = state.statuses[s.id] === 'hint' ? 'second' : 'first';
        } else if (state.statuses[s.id] === 'open') {
          statuses[s.id] = 'hint';
          placements[s.id] = null;
        } else {
          statuses[s.id] = 'revealed';
          placements[s.id] = s.answer;
          outcomes[s.id] = 'missed';
        }
      }
      return { ...state, placements, statuses, outcomes, selected: null, checked: true };
    }
    case 'finish':
      return state.sentences.every((s) => isLocked(state.statuses[s.id])) ? { ...state, phase: 'done' } : state;
  }
}

const fullSentence = (s: MatchSentence) => `${s.before} ${s.answer} ${s.after}`;

interface PasseComposeMatchGameProps {
  topic: Topic;
  sentences?: MatchSentence[];
  roundLength?: number;
  distractors?: number;
}

export default function PasseComposeMatchGame({ topic, sentences = matchSentences, roundLength = 6, distractors = 2 }: PasseComposeMatchGameProps) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const total = Math.min(roundLength, sentences.length);
  const start = () => dispatch({ type: 'start', ...deal(sentences, total, distractors) });

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><a href="/">PRACTICE ROOM</a> <span>/</span> <strong>FILL IN YESTERDAY</strong></div>
          <S.BackLink href={topicPath(topic.slug)}>← Back to {topic.title}</S.BackLink>
        </header>
        <S.Page>
          {state.phase === 'intro' && <Intro total={total} onStart={start} />}
          {state.phase === 'playing' && <Playing state={state} dispatch={dispatch} />}
          {state.phase === 'done' && <Done state={state} onRestart={start} topic={topic} />}
        </S.Page>
      </main>
    </div>
  );
}

function Intro({ total, onStart }: { total: number; onStart: () => void }) {
  return (
    <section aria-labelledby="pcm-title">
      <div className="eyebrow"><span className="eyebrow-line" /> PAST TENSES · A2</div>
      <S.Title id="pcm-title">Fill in <em>yesterday</em></S.Title>
      <S.Lead>A handful of sentences are missing their verbs, and a handful of verbs in the <em>passé composé</em> are waiting to be placed. A couple of them are wrong on purpose.</S.Lead>
      <S.Steps>
        <li><span>01</span>Drag each verb into the sentence where it belongs. You can also tap a verb, then tap a blank.</li>
        <li><span>02</span>Change your mind freely: drag a placed verb to another blank, or back to the bank.</li>
        <li><span>03</span>Check when every blank is full. Misses earn a hint and a second try.</li>
      </S.Steps>
      <S.Actions><S.PrimaryButton type="button" onClick={onStart}>Start · {total} sentences</S.PrimaryButton></S.Actions>
    </section>
  );
}

interface DragInfo {
  tile: string;
  from: string | null;
  pointerId: number;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  active: boolean;
}

interface Ghost { tile: string; x: number; y: number }

const DRAG_THRESHOLD = 6;

function dropTargetAt(x: number, y: number): string | null {
  const el = document.elementFromPoint?.(x, y);
  return el?.closest('[data-drop]')?.getAttribute('data-drop') ?? null;
}

// Pointer-based dragging, so it works the same with a mouse, a pen, or a finger.
function useTileDrag(state: State, dispatch: (action: Action) => void) {
  const stateRef = useRef(state);
  stateRef.current = state;
  const dragRef = useRef<DragInfo | null>(null);
  const suppressClick = useRef(false);
  const [ghost, setGhost] = useState<Ghost | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const cleanup = useRef<() => void>(() => {});

  useEffect(() => () => cleanup.current(), []);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>, tile: string, from: string | null) => {
    if (event.button !== 0 || dragRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = { tile, from, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top, active: false };

    const move = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (!drag.active) {
        if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < DRAG_THRESHOLD) return;
        drag.active = true;
      }
      e.preventDefault();
      setGhost({ tile: drag.tile, x: e.clientX - drag.offsetX, y: e.clientY - drag.offsetY });
      setOver(dropTargetAt(e.clientX, e.clientY));
    };

    const end = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (drag.active && e.type === 'pointerup') {
        const target = dropTargetAt(e.clientX, e.clientY);
        const current = stateRef.current;
        if (target && target !== 'bank' && !isLocked(current.statuses[target])) {
          dispatch({ type: 'place', tile: drag.tile, sentenceId: target });
        } else if (drag.from && (target === 'bank' || target === null)) {
          dispatch({ type: 'remove', sentenceId: drag.from });
        }
        // The browser fires a click right after this pointerup; it shouldn't also count as a tap.
        suppressClick.current = true;
        window.setTimeout(() => { suppressClick.current = false; }, 0);
      }
      cleanup.current();
    };

    cleanup.current = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      dragRef.current = null;
      setGhost(null);
      setOver(null);
      cleanup.current = () => {};
    };

    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  const wasDrag = () => suppressClick.current;
  return { ghost, over, onPointerDown, wasDrag };
}

function Playing({ state, dispatch }: { state: State; dispatch: (action: Action) => void }) {
  const { ghost, over, onPointerDown, wasDrag } = useTileDrag(state, dispatch);
  const placed = new Set(Object.values(state.placements).filter((t): t is string => t !== null));
  const bank = state.tiles.filter((tile) => !placed.has(tile));
  const open = state.sentences.filter((s) => !isLocked(state.statuses[s.id]));
  const allLocked = open.length === 0;
  const canCheck = !allLocked && open.every((s) => state.placements[s.id]);
  const correctCount = state.sentences.filter((s) => state.statuses[s.id] === 'correct').length;
  const hintCount = state.sentences.filter((s) => state.statuses[s.id] === 'hint').length;

  const tapBlank = (s: MatchSentence) => {
    if (wasDrag() || isLocked(state.statuses[s.id])) return;
    if (state.selected) dispatch({ type: 'place', tile: state.selected, sentenceId: s.id });
    else if (state.placements[s.id]) dispatch({ type: 'remove', sentenceId: s.id });
  };

  return (
    <section aria-labelledby="pcm-heading">
      <S.Card>
        <S.BankWrap>
          <S.BankHeader>
            <S.ProgressLabel id="pcm-heading">Verb bank · {bank.length} left</S.ProgressLabel>
            <span>{state.selected ? <>Now tap a blank for <em>{state.selected}</em>.</> : 'Drag a verb, or tap it, then a blank.'}</span>
          </S.BankHeader>
          <S.Bank data-drop="bank" $over={over === 'bank'} aria-label="Verb bank">
            {bank.length === 0 && <S.BankEmpty>Every verb has found a place.</S.BankEmpty>}
            {bank.map((tile) => (
              <S.WordTile
                key={tile}
                type="button"
                aria-pressed={state.selected === tile}
                $selected={state.selected === tile}
                $lifted={ghost?.tile === tile}
                onPointerDown={(e: ReactPointerEvent<HTMLButtonElement>) => onPointerDown(e, tile, null)}
                onClick={() => !wasDrag() && dispatch({ type: 'select', tile })}
              >
                {tile}
              </S.WordTile>
            ))}
          </S.Bank>
        </S.BankWrap>

        <S.Phrases>
          {state.sentences.map((s, i) => {
            const status = state.statuses[s.id];
            const tile = state.placements[s.id];
            const locked = isLocked(status);
            const blankState: BlankState = locked ? (status as BlankState) : over === s.id ? 'over' : tile ? 'filled' : status === 'hint' ? 'hint' : 'empty';
            const label = tile ? `${tile}, blank ${i + 1}` : `Blank ${i + 1}`;
            return (
              <S.Phrase key={s.id}>
                <S.PhraseNumber aria-hidden="true">{String(i + 1).padStart(2, '0')}</S.PhraseNumber>
                <S.PhraseLine>
                  <span>{s.before}</span>
                  <S.Blank
                    type="button"
                    data-drop={s.id}
                    $state={blankState}
                    $lifted={ghost?.tile === tile}
                    disabled={locked}
                    aria-label={label}
                    onPointerDown={(e: ReactPointerEvent<HTMLButtonElement>) => tile && !locked && onPointerDown(e, tile, s.id)}
                    onClick={() => tapBlank(s)}
                  >
                    {tile ?? <small>{status === 'hint' ? 'try again' : 'drop here'}</small>}
                    {status === 'correct' && <S.Mark aria-hidden="true">✓</S.Mark>}
                  </S.Blank>
                  <span>{s.after}</span>
                </S.PhraseLine>
                <S.PhraseHelp>
                  {s.prompt}
                  {(status === 'hint' || status === 'revealed') && <> <strong>{status === 'hint' ? 'Hint:' : 'Answer shown:'}</strong> {s.hint}</>}
                </S.PhraseHelp>
              </S.Phrase>
            );
          })}
        </S.Phrases>

        <div aria-live="polite">
          {state.checked && !allLocked && (
            <S.Feedback $tone="hint"><strong>✳ {correctCount} in place.</strong> {hintCount > 0 ? `${hintCount} need${hintCount === 1 ? 's' : ''} another look; the hints are under each sentence.` : 'Fill the remaining blanks and check again.'}</S.Feedback>
          )}
          {allLocked && <S.Feedback $tone="correct"><strong>✓ All sentences complete.</strong> Every verb is where it belongs.</S.Feedback>}
        </div>

        <S.Actions>
          {allLocked
            ? <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'finish' })} autoFocus>See how it went</S.PrimaryButton>
            : <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'check' })} disabled={!canCheck}>{state.checked ? 'Check again' : 'Check'}</S.PrimaryButton>}
        </S.Actions>
      </S.Card>

      {ghost && <S.Ghost aria-hidden="true" style={{ left: ghost.x, top: ghost.y }}>{ghost.tile}</S.Ghost>}
    </section>
  );
}

const outcomeLabels: Record<Outcome, string> = { first: 'First try', second: 'With a hint', missed: 'To review' };

function Done({ state, onRestart, topic }: { state: State; onRestart: () => void; topic: Topic }) {
  const outcomes = state.sentences.map((s) => state.outcomes[s.id]);
  const first = outcomes.filter((o) => o === 'first').length;
  const second = outcomes.filter((o) => o === 'second').length;

  return (
    <section aria-labelledby="pcm-done">
      <div className="eyebrow"><span className="eyebrow-line" /> PRACTICE COMPLETE</div>
      <S.Title id="pcm-done"><em>Bien joué.</em></S.Title>
      <S.Lead>You placed {state.sentences.length} verbs: {first} on the first try{second > 0 && `, ${second} after a hint`}. Here are the sentences, all together.</S.Lead>
      <S.Review>
        {state.sentences.map((s) => (
          <li key={s.id}>
            <span>{fullSentence(s)}</span>
            <S.OutcomeTag $outcome={state.outcomes[s.id]}>{outcomeLabels[state.outcomes[s.id]]}</S.OutcomeTag>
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
