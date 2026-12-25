import { GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';
import type { Draw, Ticket } from '../types/lotto';

/** 1253회(2026-12-05 추첨) 견본 — 당첨번호 3·11·17·26·34·42, 보너스 7 */
export const sampleDraw: Draw = {
  round: 1253, drawDate: '2026-12-05', numbers: [3, 11, 17, 26, 34, 42], bonus: 7,
  prizeByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 2592525282, [Rank.SECOND]: 45087397, [Rank.THIRD]: 1443902, [Rank.FOURTH]: 50000,
    [Rank.FIFTH]: 5000,
  },
  winnerCountByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 11, [Rank.SECOND]: 87, [Rank.THIRD]: 2904, [Rank.FOURTH]: 146512,
    [Rank.FIFTH]: 2439186,
  },
};

export const FIFTH_PRIZE_NUMBERS: number[] = [3, 11, 17, 40, 44, 45];
export const SECOND_PRIZE_NUMBERS: number[] = [3, 7, 11, 17, 26, 34];
export const NO_PRIZE_NUMBERS: number[] = [1, 2, 4, 5, 6, 8];

/** 게임 하나짜리 용지 */
export function sampleTicket(id: string, round: number, numbers: number[]): Ticket {
  return {
    id, round, registeredAt: '2026-12-01T03:00:00.000Z', source: TicketSource.QR, name: '',
    games: [{ label: GameLabel.A, mode: PickMode.AUTO, numbers }],
  };
}
