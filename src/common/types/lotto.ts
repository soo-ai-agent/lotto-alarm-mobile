import type { DrawStatus, GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';

export interface Game {
  label: GameLabel;
  mode: PickMode;
  numbers: number[];
}

export interface Ticket {
  id: string;
  round: number;
  games: Game[];
  registeredAt: string;
  source: TicketSource;
  /** 사용자가 붙인 이름 — 안 붙였으면 빈 문자열이고 화면은 순번('용지 1')으로 부른다 */
  name: string;
}

export interface Draw {
  round: number;
  numbers: number[];
  bonus: number;
  drawDate: string;
  /** 등수별 1인당 당첨금. 추첨 직후 집계 전이면 0 이다(isPrizeAnnounced) */
  prizeByRank: Record<Rank, number>;
  /** 등수별 당첨 게임 수. 집계 전이거나, 이 값을 저장하기 전에 받아 둔 회차면 0 이다(hasWinnerCounts) */
  winnerCountByRank: Record<Rank, number>;
}

export type DrawByRound = Partial<Record<number, Draw>>;

export type DrawState =
  | { status: DrawStatus.WAITING }
  | { status: DrawStatus.CHECKING }
  | { status: DrawStatus.DRAWN; draw: Draw };

export interface GameVerdict {
  rank: Rank;
  matched: number[];
  /** 집계 전이면 0 */
  prize: number;
}

export interface TicketVerdict {
  bestRank: Rank;
  /** 당첨 게임 중 하나라도 금액이 집계 전이면 0 — 화면은 금액 대신 등수를 보여 준다 */
  prizeTotal: number;
}

export interface Celebration {
  round: number;
  rank: Rank;
  prizeTotal: number;
}

export type CelebrationState = { isShown: false } | { isShown: true; celebration: Celebration };
