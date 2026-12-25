import { DrawStatus, GameLabel, PickMode, Rank } from '../enums/lotto';
import type { Draw, DrawByRound, DrawState, Game, GameVerdict, Ticket, TicketVerdict } from '../types/lotto';

export const GAME_LABELS: readonly GameLabel[] = Object.values(GameLabel);
export const MAX_GAMES = 5;
export const NUMBERS_PER_GAME = 6;
export const MIN_NUMBER = 1;
export const MAX_NUMBER = 45;

export function judgeGame(numbers: number[], draw: Draw): GameVerdict {
  const matched: number[] = numbers.filter((number) => draw.numbers.includes(number));
  const hasBonus: boolean = numbers.includes(draw.bonus);
  const rank: Rank = toRank(matched.length, hasBonus);
  let matchedNumbers: number[] = matched;
  if (rank === Rank.SECOND) {
    matchedNumbers = [...matched, draw.bonus];
  }
  return { rank, matched: matchedNumbers, prize: draw.prizeByRank[rank] };
}

function toRank(matchedCount: number, hasBonus: boolean): Rank {
  if (matchedCount === 6) {
    return Rank.FIRST;
  }
  if (matchedCount === 5 && hasBonus) {
    return Rank.SECOND;
  }
  if (matchedCount === 5) {
    return Rank.THIRD;
  }
  if (matchedCount === 4) {
    return Rank.FOURTH;
  }
  if (matchedCount === 3) {
    return Rank.FIFTH;
  }
  return Rank.NONE;
}

export function judgeTicket(ticket: Ticket, draw: Draw): TicketVerdict {
  return judgeGames(ticket.games, draw);
}

export function judgeTickets(tickets: Ticket[], draw: Draw): TicketVerdict {
  const games: Game[] = [];
  for (const ticket of tickets) {
    games.push(...ticket.games);
  }
  return judgeGames(games, draw);
}

function judgeGames(games: Game[], draw: Draw): TicketVerdict {
  let bestRank: Rank = Rank.NONE;
  let prizeTotal: number = 0;
  let hasUnannouncedPrize: boolean = false;
  for (const game of games) {
    const verdict: GameVerdict = judgeGame(game.numbers, draw);
    if (isBetterRank(verdict.rank, bestRank)) {
      bestRank = verdict.rank;
    }
    if (verdict.rank !== Rank.NONE && verdict.prize === 0) {
      hasUnannouncedPrize = true;
    }
    prizeTotal += verdict.prize;
  }
  if (hasUnannouncedPrize) {
    prizeTotal = 0;
  }
  return { bestRank, prizeTotal };
}

/** 5등은 매 회차 당첨자가 있다 — 5등 금액이 0 이면 아직 집계 전이다 */
export function isPrizeAnnounced(draw: Draw): boolean {
  return draw.prizeByRank[Rank.FIFTH] > 0;
}

/** 당첨 게임 수를 저장하기 전에 받아 둔 회차는 당첨금만 있다 — 5등은 매 회차 당첨자가 있어 0 이면 아직 못 받은 것이다 */
export function hasWinnerCounts(draw: Draw): boolean {
  return draw.winnerCountByRank[Rank.FIFTH] > 0;
}

function isBetterRank(candidate: Rank, current: Rank): boolean {
  if (candidate === Rank.NONE) {
    return false;
  }
  return current === Rank.NONE || candidate < current;
}

export function isHighlightRank(rank: Rank): boolean {
  return rank === Rank.FIRST || rank === Rank.SECOND;
}

const HUNDRED_MILLION: number = 100000000;
const TEN_THOUSAND: number = 10000;

/** 1억 이상은 '25억 9,252만 5,282원' 처럼 끊어 적는다 — 자릿수 쉼표만으로는 한눈에 안 읽힌다 */
export function formatWon(amount: number): string {
  if (amount < HUNDRED_MILLION) {
    return `${amount.toLocaleString('ko-KR')}원`;
  }
  const hundredMillions: number = Math.floor(amount / HUNDRED_MILLION);
  const tenThousands: number = Math.floor((amount % HUNDRED_MILLION) / TEN_THOUSAND);
  const rest: number = amount % TEN_THOUSAND;
  const parts: string[] = [`${hundredMillions.toLocaleString('ko-KR')}억`];
  if (tenThousands > 0) {
    parts.push(`${tenThousands.toLocaleString('ko-KR')}만`);
  }
  if (rest > 0) {
    parts.push(rest.toLocaleString('ko-KR'));
  }
  return `${parts.join(' ')}원`;
}

export function isCompleteGame(game: Game): boolean {
  const unique: Set<number> = new Set(game.numbers);
  if (unique.size !== NUMBERS_PER_GAME) {
    return false;
  }
  return game.numbers.every(
    (number) => Number.isInteger(number) && number >= MIN_NUMBER && number <= MAX_NUMBER,
  );
}

export function hasSameGames(left: Game[], right: Game[]): boolean {
  if (left.length !== right.length) {
    return false;
  }
  return toGameKey(left) === toGameKey(right);
}

function toGameKey(games: Game[]): string {
  return games.map((game) => [...game.numbers].sort((a, b) => a - b).join(',')).join('|');
}

/** 용지 QR 의 게임 구분문자. 실물 확인이 안 된 문자가 올 수 있어 모르는 문자는 자동으로 본다 (docs/TICKET_QR.md) */
export function toPickMode(code: string): PickMode {
  if (code === 'm') {
    return PickMode.MANUAL;
  }
  if (code === 's') {
    return PickMode.SEMI_AUTO;
  }
  return PickMode.AUTO;
}

export function toDrawState(draws: DrawByRound, round: number, isChecking: boolean): DrawState {
  if (isChecking) {
    return { status: DrawStatus.CHECKING };
  }
  const draw: Draw | undefined = draws[round];
  if (draw === undefined) {
    return { status: DrawStatus.WAITING };
  }
  return { status: DrawStatus.DRAWN, draw };
}
