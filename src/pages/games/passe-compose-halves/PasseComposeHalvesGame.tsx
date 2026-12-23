import { useReducer } from 'react';
import LanguageSwitcher from '../../../components/LanguageSwitcher';
import Sidebar from '../../../components/Sidebar';
import * as L from '../../../components/Layout.styles';
import { halfPairs } from '../../../data/passeComposeHalves';
import type { HalfPair } from '../../../data/passeComposeHalves';
import { topicPath } from '../../../data/topics';
import type { Topic } from '../../../data/topics';
import { useI18n } from '../../../i18n';
import * as S from './PasseComposeHalvesGame.styles';
import type { BlankState } from '../passe-compose-match/PasseComposeMatchGame.styles';

type RowStatus = 'open' | 'hint' | 'correct' | 'revealed';
type Outcome = 'first' | 'second' | 'missed';

interface State {
  phase: 'intro' | 'playing' | 'done';
  pairs: HalfPair[];
  tiles: string[];
  placements: Record<string, string | null>;
  statuses: Record<string, RowStatus>;
  outcomes: Record<string, Outcome>;
  selected: string | null;
  checked: boolean;
}

type Action =
  | { type: 'start'; pairs: HalfPair[]; tiles: string[] }
  | { type: 'select'; tile: string }
  | { type: 'place'; tile: string; pairId: string }
  | { type: 'remove'; pairId: string }
  | { type: 'check' }
  | { type: 'finish' };

const initialState: State = { phase: 'intro', pairs: [], tiles: [], placements: {}, statuses: {}, outcomes: {}, selected: null, checked: false };

const isLocked = (status: RowStatus | undefined) => status === 'correct' || status === 'revealed';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start': {
      const ids = action.pairs.map((pair) => pair.id);
      return {
        ...initialState,
        phase: 'playing',
        pairs: action.pairs,
        tiles: action.tiles,
        placements: Object.fromEntries(ids.map((id) => [id, null])),
        statuses: Object.fromEntries(ids.map((id) => [id, 'open' as const]))
      };
    }
    case 'select':
      return { ...state, selected: action.tile === state.selected ? null : action.tile };
    case 'place': {
      if (isLocked(state.statuses[action.pairId])) return state;
      const placements = Object.fromEntries(Object.entries(state.placements).map(([id, tile]) => [id, tile === action.tile ? null : tile]));
      placements[action.pairId] = action.tile;
      return { ...state, placements, selected: null };
    }
    case 'remove':
      if (isLocked(state.statuses[action.pairId])) return state;
      return { ...state, placements: { ...state.placements, [action.pairId]: null } };
    case 'check': {
      const open = state.pairs.filter((pair) => !isLocked(state.statuses[pair.id]));
      if (open.length === 0 || open.some((pair) => !state.placements[pair.id])) return state;
      const placements = { ...state.placements };
      const statuses = { ...state.statuses };
      const outcomes = { ...state.outcomes };
      for (const pair of open) {
        if (placements[pair.id] === pair.right) {
          statuses[pair.id] = 'correct';
          outcomes[pair.id] = state.statuses[pair.id] === 'hint' ? 'second' : 'first';
        } else if (state.statuses[pair.id] === 'open') {
          statuses[pair.id] = 'hint';
          placements[pair.id] = null;
        } else {
          statuses[pair.id] = 'revealed';
          placements[pair.id] = pair.right;
          outcomes[pair.id] = 'missed';
        }
      }
      return { ...state, placements, statuses, outcomes, selected: null, checked: true };
    }
    case 'finish':
      return state.pairs.every((pair) => isLocked(state.statuses[pair.id])) ? { ...state, phase: 'done' } : state;
  }
}

const fullSentence = (pair: HalfPair) => `${pair.left} ${pair.right}.`;

interface PasseComposeHalvesGameProps {
  topic: Topic;
  pairs?: HalfPair[];
  roundLength?: number;
}

export default function PasseComposeHalvesGame({ topic, pairs = halfPairs, roundLength = 5 }: PasseComposeHalvesGameProps) {
  const { copy } = useI18n();
  const [state, dispatch] = useReducer(reducer, initialState);
  const topicCopy = copy.catalog.topics[topic.slug];
  const total = Math.min(roundLength, pairs.length);
  const start = () => {
    const dealt = shuffle(pairs).slice(0, total);
    dispatch({ type: 'start', pairs: dealt, tiles: shuffle(dealt.map((pair) => pair.right)) });
  };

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
    <section aria-labelledby="pch-title">
      <L.Eyebrow><L.EyebrowLine /> {copy.passeComposeHalves.eyebrow}</L.Eyebrow>
      <S.Title id="pch-title">{copy.passeComposeHalves.titleLead} <em>{copy.passeComposeHalves.titleEmphasis}</em></S.Title>
      <S.Lead>{copy.passeComposeHalves.lead}</S.Lead>
      <S.Steps>
        <li><span>01</span>{copy.passeComposeHalves.steps.choose}</li>
        <li><span>02</span>{copy.passeComposeHalves.steps.change}</li>
        <li><span>03</span>{copy.passeComposeHalves.steps.check}</li>
      </S.Steps>
      <S.Actions><S.PrimaryButton type="button" onClick={onStart}>{copy.passeComposeHalves.start(total)}</S.PrimaryButton></S.Actions>
    </section>
  );
}

function Playing({ state, dispatch }: { state: State; dispatch: (action: Action) => void }) {
  const { copy } = useI18n();
  const placed = new Set(Object.values(state.placements).filter((tile): tile is string => tile !== null));
  const bank = state.tiles.filter((tile) => !placed.has(tile));
  const open = state.pairs.filter((pair) => !isLocked(state.statuses[pair.id]));
  const allLocked = open.length === 0;
  const canCheck = !allLocked && open.every((pair) => state.placements[pair.id]);
  const correctCount = state.pairs.filter((pair) => state.statuses[pair.id] === 'correct').length;
  const hintCount = state.pairs.filter((pair) => state.statuses[pair.id] === 'hint').length;

  const tapBlank = (pair: HalfPair) => {
    if (isLocked(state.statuses[pair.id])) return;
    if (state.selected) dispatch({ type: 'place', tile: state.selected, pairId: pair.id });
    else if (state.placements[pair.id]) dispatch({ type: 'remove', pairId: pair.id });
  };

  return (
    <section aria-labelledby="pch-heading">
      <S.Card>
        <S.BankWrap>
          <S.BankHeader>
            <S.ProgressLabel id="pch-heading">{copy.passeComposeHalves.bankLeft(bank.length)}</S.ProgressLabel>
            <span>{state.selected ? copy.passeComposeHalves.selected(state.selected) : copy.passeComposeHalves.bankInstruction}</span>
          </S.BankHeader>
          <S.Bank $over={false} aria-label={copy.passeComposeHalves.bankLabel}>
            {bank.length === 0 && <S.BankEmpty>{copy.passeComposeHalves.bankEmpty}</S.BankEmpty>}
            {bank.map((tile) => (
              <S.WordTile
                key={tile}
                type="button"
                aria-pressed={state.selected === tile}
                $selected={state.selected === tile}
                $lifted={false}
                onClick={() => dispatch({ type: 'select', tile })}
              >
                {tile}
              </S.WordTile>
            ))}
          </S.Bank>
        </S.BankWrap>

        <S.Phrases>
          {state.pairs.map((pair, i) => {
            const status = state.statuses[pair.id];
            const tile = state.placements[pair.id];
            const locked = isLocked(status);
            const blankState: BlankState = locked ? (status as BlankState) : tile ? 'filled' : status === 'hint' ? 'hint' : 'empty';
            const label = tile ? copy.passeComposeHalves.blankWithTile(tile, i + 1) : copy.passeComposeHalves.blank(i + 1);
            const hint = copy.passeComposeHalves.hints[pair.hintKey];
            return (
              <S.Phrase key={pair.id}>
                <S.PhraseNumber aria-hidden="true">{String(i + 1).padStart(2, '0')}</S.PhraseNumber>
                <S.PhraseLine>
                  <span>{pair.left}</span>
                  <S.Blank
                    type="button"
                    $state={blankState}
                    $lifted={false}
                    disabled={locked}
                    aria-label={label}
                    onClick={() => tapBlank(pair)}
                  >
                    {tile ?? <small>{status === 'hint' ? copy.passeComposeHalves.tryAgain : copy.passeComposeHalves.dropHere}</small>}
                    {status === 'correct' && <S.Mark aria-hidden="true">✓</S.Mark>}
                  </S.Blank>
                </S.PhraseLine>
                {(status === 'hint' || status === 'revealed') && (
                  <S.PhraseHelp>
                    <strong>{status === 'hint' ? copy.passeComposeHalves.hintLabel : copy.passeComposeHalves.answerShown}</strong> {hint}
                  </S.PhraseHelp>
                )}
              </S.Phrase>
            );
          })}
        </S.Phrases>

        <div aria-live="polite">
          {state.checked && !allLocked && (
            <S.Feedback $tone="hint"><strong>{copy.passeComposeHalves.inPlace(correctCount)}</strong> {hintCount > 0 ? copy.passeComposeHalves.needsLook(hintCount) : copy.passeComposeHalves.keepGoing}</S.Feedback>
          )}
          {allLocked && <S.Feedback $tone="correct"><strong>{copy.passeComposeHalves.allComplete}</strong> {copy.passeComposeHalves.allCompleteDetail}</S.Feedback>}
        </div>

        <S.Actions>
          {allLocked
            ? <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'finish' })} autoFocus>{copy.common.seeHowItWent}</S.PrimaryButton>
            : <S.PrimaryButton type="button" onClick={() => dispatch({ type: 'check' })} disabled={!canCheck}>{state.checked ? copy.common.checkAgain : copy.common.check}</S.PrimaryButton>}
        </S.Actions>
      </S.Card>
    </section>
  );
}

function Done({ state, onRestart, topic }: { state: State; onRestart: () => void; topic: Topic }) {
  const { copy } = useI18n();
  const topicCopy = copy.catalog.topics[topic.slug];
  const outcomes = state.pairs.map((pair) => state.outcomes[pair.id]);
  const first = outcomes.filter((outcome) => outcome === 'first').length;
  const second = outcomes.filter((outcome) => outcome === 'second').length;
  const outcomeLabels: Record<Outcome, string> = {
    first: copy.common.results.firstTry,
    second: copy.common.results.withHint,
    missed: copy.common.results.toReview
  };

  return (
    <section aria-labelledby="pch-done">
      <L.Eyebrow><L.EyebrowLine /> {copy.passeComposeHalves.doneEyebrow}</L.Eyebrow>
      <S.Title id="pch-done"><em>{copy.passeComposeHalves.doneTitle}</em></S.Title>
      <S.Lead>{copy.passeComposeHalves.doneLead(state.pairs.length, first, second)}</S.Lead>
      <S.Review>
        {state.pairs.map((pair) => (
          <li key={pair.id}>
            <span>{fullSentence(pair)}</span>
            <S.OutcomeTag $outcome={state.outcomes[pair.id]}>{outcomeLabels[state.outcomes[pair.id]]}</S.OutcomeTag>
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
