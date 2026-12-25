import { formatWon, isHighlightRank, judgeGame, judgeTicket } from '../../common/lib/lottoRules';
import { formatRegisteredDate } from '../../common/lib/round';
import { fillMessage } from '../../common/lib/fillMessage';
import { BallLook, DrawStatus, GameLabel, Rank } from '../../common/enums/lotto';
import { LottoMessages } from '../../common/enums/messages';
import { DrawResultMessages } from '../../draw/enums/messages';
import { TicketCardMessages, TicketDeleteMessages, TicketSourceMessages } from '../enums/messages';
import { GameResultKind } from '../enums/ticketCard';
import type { Draw, DrawState, Game, GameVerdict, Ticket, TicketVerdict } from '../../common/types/lotto';

export interface BallView {
  value: number;
  look: BallLook;
}

export interface GameResult {
  kind: GameResultKind;
  /** 추첨 전이면 빈 문자열 */
  text: string;
}

export interface GameRowView {
  label: GameLabel;
  balls: BallView[];
  result: GameResult;
}

/** 당첨 게임이 있는 용지만 맨 아래에 당첨금 줄을 그린다 */
export type TicketClaim =
  | { hasPrize: false }
  /** rank — 그 용지의 가장 높은 등수. 받는 방법이 등수에 따라 다르다 */
  | { hasPrize: true; rank: Rank; prizeLabel: string };

export interface TicketCardView {
  id: string;
  /** 붙인 이름, 없으면 순번('용지 1') */
  title: string;
  /** 붙인 이름 그대로 — 이름 시트의 입력 칸이 이 값으로 시작한다. 없으면 빈 문자열 */
  name: string;
  renameLabel: string;
  deleteLabel: string;
  games: GameRowView[];
  claim: TicketClaim;
  /** 삭제 확인 시트의 제목과 보조 줄 — 등록 경로와 등록일은 거기에만 보인다 */
  deleteTitle: string;
  deleteMeta: string;
}

/** tickets — 홈에 놓는 순서대로. 순번('용지 1')은 그 순서를 따른다 */
export function toTicketCards(tickets: Ticket[], drawState: DrawState): TicketCardView[] {
  const cards: TicketCardView[] = [];
  for (const [index, ticket] of tickets.entries()) {
    const order: number = index + 1;
    let title: string = fillMessage(TicketCardMessages.TITLE, { order });
    let deleteTitle: string = toDeleteTitle(title, order);
    if (ticket.name !== '') {
      title = ticket.name;
      deleteTitle = fillMessage(TicketDeleteMessages.TITLE_NAMED, { name: ticket.name });
    }
    cards.push({
      id: ticket.id,
      title,
      name: ticket.name,
      renameLabel: fillMessage(TicketCardMessages.RENAME_LABEL, { title }),
      deleteLabel: fillMessage(TicketCardMessages.DELETE_LABEL, { title }),
      games: ticket.games.map((game) => toGameRow(game, drawState)),
      claim: toClaim(ticket, drawState),
      deleteTitle,
      deleteMeta: fillMessage(TicketDeleteMessages.META, {
        round: ticket.round,
        registeredDate: formatRegisteredDate(ticket.registeredAt),
        source: TicketSourceMessages[ticket.source],
        gameCount: ticket.games.length,
      }),
    });
  }
  return cards;
}

function toGameRow(game: Game, drawState: DrawState): GameRowView {
  if (drawState.status !== DrawStatus.DRAWN) {
    // 추첨 전에는 맞고 틀림이 없어 모든 번호를 구간 색으로 채운다
    const balls: BallView[] = game.numbers.map((value) => ({ value, look: BallLook.FILLED }));
    return { label: game.label, balls, result: { kind: GameResultKind.PENDING, text: '' } };
  }
  const verdict: GameVerdict = judgeGame(game.numbers, drawState.draw);
  const balls: BallView[] = game.numbers.map((value) => ({ value, look: toBallLook(value, verdict, drawState.draw) }));
  return { label: game.label, balls, result: toResult(verdict.rank) };
}

/** 맞힌 번호만 색 공으로 채운다 — 2등을 만든 보너스 번호에는 파란 테를 두른다 */
function toBallLook(value: number, verdict: GameVerdict, draw: Draw): BallLook {
  if (!verdict.matched.includes(value)) {
    return BallLook.MISSED;
  }
  if (verdict.rank === Rank.SECOND && value === draw.bonus) {
    return BallLook.BONUS;
  }
  return BallLook.FILLED;
}

function toResult(rank: Rank): GameResult {
  if (rank === Rank.NONE) {
    return { kind: GameResultKind.NO_MATCH, text: DrawResultMessages.NO_MATCH };
  }
  let kind: GameResultKind = GameResultKind.PRIZE;
  if (isHighlightRank(rank)) {
    kind = GameResultKind.TOP_PRIZE;
  }
  return { kind, text: fillMessage(LottoMessages.RANK, { rank }) };
}

function toClaim(ticket: Ticket, drawState: DrawState): TicketClaim {
  if (drawState.status !== DrawStatus.DRAWN) {
    return { hasPrize: false };
  }
  const verdict: TicketVerdict = judgeTicket(ticket, drawState.draw);
  if (verdict.bestRank === Rank.NONE) {
    return { hasPrize: false };
  }
  // 1~3등 금액은 추첨 뒤 집계해 발표한다 — 그 전에는 합계가 0 이다
  let prizeLabel: string = TicketCardMessages.PRIZE_PENDING;
  if (verdict.prizeTotal > 0) {
    prizeLabel = fillMessage(TicketCardMessages.PRIZE, { amount: formatWon(verdict.prizeTotal) });
  }
  return { hasPrize: true, rank: verdict.bestRank, prizeLabel };
}

/** 읽었을 때 받침 없이 끝나는 숫자 — 이(2)·사(4)·오(5)·구(9) */
const LAST_DIGITS_WITHOUT_FINAL_CONSONANT: readonly number[] = [2, 4, 5, 9];

function toDeleteTitle(title: string, order: number): string {
  if (LAST_DIGITS_WITHOUT_FINAL_CONSONANT.includes(order % 10)) {
    return fillMessage(TicketDeleteMessages.TITLE_WITHOUT_FINAL_CONSONANT, { title });
  }
  return fillMessage(TicketDeleteMessages.TITLE_WITH_FINAL_CONSONANT, { title });
}
