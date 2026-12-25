import {
  formatWon, judgeGame, judgeTicket, judgeTickets, hasSameGames, toDrawState
} from '../lib/lottoRules';
import {
  currentRound, drawAt, formatRegisteredDate, isDrawn, isSellableRound, latestDrawnRound, timeLeftUntil, isSalesClosed
} from '../lib/round';
import { DrawStatus, GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';
import type { Draw, Game, Ticket } from '../types/lotto';

const draw: Draw = {
  round: 1156, numbers: [8, 13, 21, 29, 35, 42], bonus: 4, drawDate: '2026-08-01',
  prizeByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 2592525282, [Rank.SECOND]: 45087397, [Rank.THIRD]: 1443902, [Rank.FOURTH]: 50000,
    [Rank.FIFTH]: 5000,
  },
  winnerCountByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 11, [Rank.SECOND]: 87, [Rank.THIRD]: 2904, [Rank.FOURTH]: 146512,
    [Rank.FIFTH]: 2439186,
  },
};

describe('judgeGame', () => {
  it('6개 일치는 1등', () => expect(judgeGame([8, 13, 21, 29, 35, 42], draw).rank).toBe(Rank.FIRST));
  it('5개 + 보너스는 2등', () => expect(judgeGame([8, 13, 21, 29, 35, 4], draw).rank).toBe(Rank.SECOND));
  it('5개는 3등', () => expect(judgeGame([8, 13, 21, 29, 35, 44], draw).rank).toBe(Rank.THIRD));
  it('4개는 4등', () => expect(judgeGame([8, 13, 21, 29, 44, 45], draw).rank).toBe(Rank.FOURTH));
  it('3개는 5등', () => expect(judgeGame([8, 13, 21, 43, 44, 45], draw).rank).toBe(Rank.FIFTH));
  it('2개는 낙첨', () => expect(judgeGame([8, 13, 41, 43, 44, 45], draw).rank).toBe(Rank.NONE));
  it('당첨금은 그 회차의 등수별 금액이다', () => expect(judgeGame([8, 13, 21, 29, 35, 42], draw).prize).toBe(2592525282));
});

describe('judgeTicket', () => {
  it('최고 등수와 당첨금 합계를 낸다', () => {
    const ticket: Ticket = ticketWith('ticket-1', [[8, 13, 21, 43, 44, 45], [1, 2, 3, 4, 5, 6]]);
    expect(judgeTicket(ticket, draw)).toEqual({ bestRank: Rank.FIFTH, prizeTotal: 5000 });
  });

  it('당첨 게임이 여럿이면 가장 높은 등수를 고른다', () => {
    const ticket: Ticket = ticketWith('ticket-1', [[8, 13, 21, 43, 44, 45], [8, 13, 21, 29, 44, 45]]);
    expect(judgeTicket(ticket, draw)).toEqual({ bestRank: Rank.FOURTH, prizeTotal: 55000 });
  });
});

describe('judgeTickets', () => {
  it('당첨 게임의 금액이 아직 집계 전이면 합계를 0 으로 둔다', () => {
    const unannounced: Draw = { ...draw, prizeByRank: { ...draw.prizeByRank, [Rank.FIRST]: 0 } };
    const tickets: Ticket[] = [ticketWith('ticket-1', [[8, 13, 21, 29, 35, 42], [8, 13, 21, 43, 44, 45]])];
    expect(judgeTickets(tickets, unannounced)).toEqual({ bestRank: Rank.FIRST, prizeTotal: 0 });
  });

  it('용지 여러 장의 최고 등수와 당첨금 합계를 낸다', () => {
    const fourth: Ticket = ticketWith('ticket-1', [[8, 13, 21, 29, 44, 45]]);
    const fifth: Ticket = ticketWith('ticket-2', [[8, 13, 21, 43, 44, 45]]);
    expect(judgeTickets([fifth, fourth], draw)).toEqual({ bestRank: Rank.FOURTH, prizeTotal: 55000 });
  });
});

function ticketWith(id: string, numbersByGame: number[][]): Ticket {
  const games: Game[] = [];
  for (const [index, numbers] of numbersByGame.entries()) {
    games.push({ label: Object.values(GameLabel)[index], mode: PickMode.AUTO, numbers });
  }
  return { id, round: 1156, registeredAt: '2026-07-30T00:00:00.000Z', source: TicketSource.QR, name: '', games };
}

describe('hasSameGames', () => {
  it('번호 순서가 달라도 같은 게임으로 본다', () => {
    const left = [{ label: GameLabel.A, mode: PickMode.AUTO, numbers: [3, 1, 2, 4, 5, 6] }];
    const right = [{ label: GameLabel.A, mode: PickMode.MANUAL, numbers: [1, 2, 3, 4, 5, 6] }];
    expect(hasSameGames(left, right)).toBe(true);
  });
});

describe('currentRound', () => {
  it('추첨 직후에는 방금 추첨한 회차가 이번 회차', () => {
    const now = new Date('2026-08-08T12:00:00Z');
    expect(drawAt(currentRound(now)).getTime()).toBeLessThan(now.getTime());
  });
  it('일요일 06:00을 넘기면 다음 회차로 넘어간다', () => {
    const before: number = currentRound(new Date('2026-08-08T20:00:00Z'));
    const after: number = currentRound(new Date('2026-08-08T22:00:00Z'));
    expect(after).toBe(before + 1);
  });
});

describe('isDrawn', () => {
  it('추첨 전 회차는 false', () => {
    const now = new Date('2026-08-10T00:00:00Z');
    expect(isDrawn(currentRound(now), now)).toBe(false);
  });
});

describe('isSellableRound', () => {
  const now = new Date('2026-08-10T00:00:00Z');

  it('판매 중인 회차와 과거 회차는 살 수 있다', () => {
    expect(isSellableRound(currentRound(now), now)).toBe(true);
    expect(isSellableRound(1, now)).toBe(true);
  });

  it('아직 판매되지 않은 미래 회차는 살 수 없다', () => {
    expect(isSellableRound(currentRound(now) + 1, now)).toBe(false);
  });

  it('1회 미만은 회차가 아니다', () => {
    expect(isSellableRound(0, now)).toBe(false);
  });
});

describe('latestDrawnRound', () => {
  it('판매 중인 회차가 아직 추첨 전이면 직전 회차', () => {
    const now = new Date('2026-08-12T00:00:00Z');
    expect(latestDrawnRound(now)).toBe(currentRound(now) - 1);
  });

  it('추첨 직후에는 방금 추첨한 회차', () => {
    const now = new Date('2026-08-08T12:00:00Z');
    expect(latestDrawnRound(now)).toBe(currentRound(now));
  });
});

describe('timeLeftUntil', () => {
  it('추첨까지 남은 일·시·분·초를 쪼개 준다', () => {
    const round: number = 1237;
    const target: number = drawAt(round).getTime();
    const now = new Date(
      target - (3 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000 + 20 * 60 * 1000 + 9 * 1000),
    );
    expect(timeLeftUntil(drawAt(round), now)).toEqual({ days: 3, hours: 5, minutes: 20, seconds: 9 });
  });

  it('추첨 시각이 지났으면 전부 0', () => {
    const round: number = 1237;
    const afterDraw = new Date(drawAt(round).getTime() + 60 * 1000);
    expect(timeLeftUntil(drawAt(round), afterDraw)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });

  it('한 시간 미만이면 분·초만 남는다', () => {
    const round: number = 1237;
    const soon = new Date(drawAt(round).getTime() - (25 * 60 * 1000 + 30 * 1000));
    expect(timeLeftUntil(drawAt(round), soon)).toEqual({ days: 0, hours: 0, minutes: 25, seconds: 30 });
  });
});

describe('formatRegisteredDate', () => {
  it('KST 날짜로 표기한다', () => {
    // UTC 로는 8월 9일이지만 KST 로는 8월 10일이다
    expect(formatRegisteredDate('2026-08-09T20:00:00.000Z')).toBe('8월 10일');
  });
});

describe('toDrawState', () => {
  it('저장된 번호가 있어도 조회 중이면 CHECKING', () => {
    expect(toDrawState({ [draw.round]: draw }, draw.round, true)).toEqual({ status: DrawStatus.CHECKING });
  });
  it('저장된 번호가 없으면 WAITING', () => {
    expect(toDrawState({}, draw.round, false)).toEqual({ status: DrawStatus.WAITING });
  });
});

describe('isSalesClosed', () => {
  it('추첨 35분 전(토 20:00)에 판매가 마감된다', () => {
    const closeAt: number = drawAt(1237).getTime() - 35 * 60 * 1000;
    expect(isSalesClosed(1237, new Date(closeAt - 1000))).toBe(false);
    expect(isSalesClosed(1237, new Date(closeAt))).toBe(true);
  });
});

describe('formatWon', () => {
  it('1억 미만은 쉼표로 끊는다', () => expect(formatWon(45087397)).toBe('45,087,397원'));
  it('1억 이상은 억·만 단위로 끊는다', () => expect(formatWon(2592525282)).toBe('25억 9,252만 5,282원'));
});
