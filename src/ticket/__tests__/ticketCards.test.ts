import { toTicketCards, type GameRowView, type TicketCardView } from '../lib/ticketCards';
import { GameResultKind } from '../enums/ticketCard';
import { BallLook, DrawStatus, GameLabel, PickMode, Rank, TicketSource } from '../../common/enums/lotto';
import type { Draw, DrawState, Ticket } from '../../common/types/lotto';

const draw: Draw = {
  round: 1237, drawDate: '2026-08-15', numbers: [3, 11, 17, 26, 34, 42], bonus: 7,
  prizeByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 2592525282, [Rank.SECOND]: 45087397, [Rank.THIRD]: 1443902, [Rank.FOURTH]: 50000,
    [Rank.FIFTH]: 5000,
  },
  winnerCountByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 11, [Rank.SECOND]: 87, [Rank.THIRD]: 2904, [Rank.FOURTH]: 146512,
    [Rank.FIFTH]: 2439186,
  },
};
const drawn: DrawState = { status: DrawStatus.DRAWN, draw };
const waiting: DrawState = { status: DrawStatus.WAITING };

function ticketWith(...numberSets: number[][]): Ticket {
  const labels: GameLabel[] = [GameLabel.A, GameLabel.B];
  return {
    id: 'ticket-1',
    round: 1237,
    registeredAt: '2026-08-10T03:00:00.000Z',
    name: '',
    source: TicketSource.QR,
    games: numberSets.map((numbers, index) => ({ label: labels[index], mode: PickMode.AUTO, numbers })),
  };
}

function firstGame(numbers: number[], drawState: DrawState): GameRowView {
  return toTicketCards([ticketWith(numbers)], drawState)[0].games[0];
}

function looksOf(game: GameRowView): BallLook[] {
  return game.balls.map((ball) => ball.look);
}

describe('게임 줄', () => {
  it('추첨 전에는 결과 칸을 비우고 모든 공을 구간 색으로 채운다', () => {
    const game: GameRowView = firstGame([1, 2, 3, 4, 5, 6], waiting);
    expect(game.result).toEqual({ kind: GameResultKind.PENDING, text: '' });
    expect(new Set(looksOf(game))).toEqual(new Set([BallLook.FILLED]));
  });

  it('5등은 노랑 표시를 달고 맞힌 번호만 색으로 채운다', () => {
    const game: GameRowView = firstGame([3, 11, 17, 40, 44, 45], drawn);
    expect(game.result).toEqual({ kind: GameResultKind.PRIZE, text: '5등' });
    expect(looksOf(game)).toEqual([
      BallLook.FILLED, BallLook.FILLED, BallLook.FILLED, BallLook.MISSED, BallLook.MISSED, BallLook.MISSED,
    ]);
  });

  it('2등은 파랑 표시를 달고 보너스 번호에 파란 테를 두른다', () => {
    const game: GameRowView = firstGame([3, 7, 11, 17, 26, 34], drawn);
    expect(game.result).toEqual({ kind: GameResultKind.TOP_PRIZE, text: '2등' });
    expect(looksOf(game)[1]).toBe(BallLook.BONUS);
  });

  it('낙첨은 강조 없이 글자만 적고 맞힌 번호의 색은 남긴다', () => {
    const game: GameRowView = firstGame([3, 11, 4, 5, 6, 8], drawn);
    expect(game.result).toEqual({ kind: GameResultKind.NO_MATCH, text: '낙첨' });
    expect(looksOf(game).slice(0, 2)).toEqual([BallLook.FILLED, BallLook.FILLED]);
  });
});

describe('용지 카드', () => {
  it('당첨 용지는 가장 높은 등수와 당첨금 합계를 맨 아래 줄에 낸다', () => {
    const ticket: Ticket = ticketWith([3, 11, 17, 40, 44, 45], [3, 11, 17, 26, 44, 45]);
    const [card]: TicketCardView[] = toTicketCards([ticket], drawn);
    expect(card.claim).toEqual({ hasPrize: true, rank: Rank.FOURTH, prizeLabel: '당첨금 55,000원' });
  });

  it('당첨금이 집계 전이면 금액 대신 발표 전이라고 적는다', () => {
    const pending: Draw = { ...draw, prizeByRank: { ...draw.prizeByRank, [Rank.FIFTH]: 0 } };
    const [card]: TicketCardView[] = toTicketCards(
      [ticketWith([3, 11, 17, 40, 44, 45])], { status: DrawStatus.DRAWN, draw: pending },
    );
    expect(card.claim).toEqual({ hasPrize: true, rank: Rank.FIFTH, prizeLabel: '당첨금 발표 전' });
  });

  it('낙첨 용지와 추첨 전 용지에는 당첨금 줄이 없다', () => {
    expect(toTicketCards([ticketWith([1, 2, 4, 5, 6, 8])], drawn)[0].claim).toEqual({ hasPrize: false });
    expect(toTicketCards([ticketWith([3, 11, 17, 26, 34, 42])], waiting)[0].claim).toEqual({ hasPrize: false });
  });

  it('순번은 놓인 순서를 따르고, 삭제 확인 제목의 조사는 순번의 받침에 맞춘다', () => {
    const tickets: Ticket[] = [ticketWith([1, 2, 3, 4, 5, 6]), ticketWith([1, 2, 3, 4, 5, 6])];
    const cards: TicketCardView[] = toTicketCards(tickets, waiting);
    expect(cards.map((card) => card.title)).toEqual(['용지 1', '용지 2']);
    expect(cards.map((card) => card.deleteTitle)).toEqual(['용지 1을 삭제할까요?', '용지 2를 삭제할까요?']);
  });

  it('삭제 확인 보조 줄에 회차·등록일·등록 경로·게임 수를 적는다', () => {
    const [card]: TicketCardView[] = toTicketCards([ticketWith([1, 2, 3, 4, 5, 6])], waiting);
    expect(card.deleteMeta).toBe('1237회 · 8월 10일 QR로 등록 · 게임 1개');
  });
});

describe('용지 이름', () => {
  it('붙인 이름이 있으면 순번 대신 그 이름으로 부른다', () => {
    const named: Ticket = { ...ticketWith([1, 2, 3, 4, 5, 6]), name: '회사 동료와' };
    expect(toTicketCards([named], waiting)[0]).toMatchObject({
      title: '회사 동료와', name: '회사 동료와', renameLabel: '회사 동료와 이름 바꾸기',
      deleteTitle: "'회사 동료와' 용지를 삭제할까요?",
    });
  });

  it('이름이 없으면 순번으로 부른다', () => {
    expect(toTicketCards([ticketWith([1, 2, 3, 4, 5, 6])], waiting)[0]).toMatchObject({
      title: '용지 1', name: '', deleteTitle: '용지 1을 삭제할까요?',
    });
  });
});
