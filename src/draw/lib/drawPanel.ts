import {
  drawAt, formatDrawDate, isDrawn, isSalesClosed, salesCloseAt, timeLeftUntil, type TimeLeft
} from '../../common/lib/round';
import { formatWon, hasWinnerCounts, isPrizeAnnounced } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { LottoMessages } from '../../common/enums/messages';
import { DrawPanelKind, DrawTab } from '../enums/drawPanel';
import { DrawPanelMessages, DrawResultMessages } from '../enums/messages';
import type { Draw, DrawState } from '../../common/types/lotto';

export interface PrizeRow {
  rank: Rank;
  rankLabel: string;
  amount: string;
  /** 당첨 게임 수를 아직 못 받았으면 빈 문자열 */
  countLabel: string;
}

export type DrawPanelContent =
  | { kind: DrawPanelKind.COUNTDOWN; label: string; timeLeft: string; note: string }
  /** note — 덧붙일 말이 없으면 빈 문자열 */
  | { kind: DrawPanelKind.WAITING; title: string; note: string }
  | { kind: DrawPanelKind.NUMBERS; numbers: number[]; bonus: number }
  | { kind: DrawPanelKind.PRIZES; rows: PrizeRow[] }
  /** body — 덧붙일 말이 없으면 빈 문자열 */
  | { kind: DrawPanelKind.NOTICE; title: string; body: string; canRetry: boolean };

export interface DrawPanelSource {
  round: number;
  now: Date;
  /** 이 회차에 등록한 용지가 있는가 — 없으면 추첨이 아니라 판매 마감까지 센다 */
  hasTicket: boolean;
  drawState: DrawState;
  tab: DrawTab;
  hasFetchFailed: boolean;
}

const WINNING_RANKS: readonly Rank[] = [Rank.FIRST, Rank.SECOND, Rank.THIRD, Rank.FOURTH, Rank.FIFTH];

export function toDrawPanel(source: DrawPanelSource): DrawPanelContent {
  const { round, now, hasTicket, drawState, tab, hasFetchFailed } = source;
  if (drawState.status === DrawStatus.CHECKING) {
    return { kind: DrawPanelKind.WAITING, title: DrawPanelMessages.CHECKING, note: '' };
  }
  if (drawState.status === DrawStatus.DRAWN) {
    return toDrawnPanel(drawState.draw, tab);
  }
  if (!isDrawn(round, now)) {
    return toCountdown(round, now, hasTicket);
  }
  if (hasFetchFailed) {
    return {
      kind: DrawPanelKind.NOTICE, title: DrawResultMessages.FETCH_FAILED, body: DrawPanelMessages.FETCH_FAILED_BODY,
      canRetry: true,
    };
  }
  // 추첨 시각은 지났는데 결과가 아직 올라오지 않았다
  return { kind: DrawPanelKind.WAITING, title: DrawPanelMessages.DRAWING, note: DrawPanelMessages.DRAWING_NOTE };
}

function toDrawnPanel(draw: Draw, tab: DrawTab): DrawPanelContent {
  if (tab === DrawTab.PRIZES) {
    return toPrizes(draw);
  }
  return { kind: DrawPanelKind.NUMBERS, numbers: draw.numbers, bonus: draw.bonus };
}

function toPrizes(draw: Draw): DrawPanelContent {
  if (!isPrizeAnnounced(draw)) {
    return { kind: DrawPanelKind.NOTICE, title: DrawPanelMessages.PRIZE_PENDING, body: '', canRetry: false };
  }
  const rows: PrizeRow[] = [];
  for (const rank of WINNING_RANKS) {
    let countLabel: string = '';
    if (hasWinnerCounts(draw)) {
      const count: string = draw.winnerCountByRank[rank].toLocaleString('ko-KR');
      countLabel = fillMessage(DrawPanelMessages.PRIZE_ROW_COUNT, { count });
    }
    const rankLabel: string = fillMessage(LottoMessages.RANK, { rank });
    rows.push({ rank, rankLabel, amount: formatWon(draw.prizeByRank[rank]), countLabel });
  }
  return { kind: DrawPanelKind.PRIZES, rows };
}

function toCountdown(round: number, now: Date, hasTicket: boolean): DrawPanelContent {
  const untilDraw: string = formatTimeLeft(timeLeftUntil(drawAt(round), now));
  if (isSalesClosed(round, now)) {
    return {
      kind: DrawPanelKind.COUNTDOWN, label: DrawPanelMessages.SALES_CLOSED_LABEL, timeLeft: untilDraw,
      note: DrawPanelMessages.SALES_CLOSED_NOTE,
    };
  }
  if (!hasTicket) {
    return {
      kind: DrawPanelKind.COUNTDOWN, label: DrawPanelMessages.SALES_CLOSE_LABEL,
      timeLeft: formatTimeLeft(timeLeftUntil(salesCloseAt(round), now)), note: DrawPanelMessages.SALES_CLOSE_NOTE,
    };
  }
  return {
    kind: DrawPanelKind.COUNTDOWN, label: DrawPanelMessages.DRAW_LABEL, timeLeft: untilDraw,
    note: fillMessage(DrawPanelMessages.DRAW_NOTE, { drawDate: formatDrawDate(round) }),
  };
}

/** 하루 아래로 내려가면 시간·분, 1시간 아래로 내려가면 분·초로 센다 */
function formatTimeLeft(timeLeft: TimeLeft): string {
  if (timeLeft.days > 0) {
    return fillMessage(DrawPanelMessages.TIME_LEFT_DAYS, { ...timeLeft });
  }
  if (timeLeft.hours > 0) {
    return fillMessage(DrawPanelMessages.TIME_LEFT_HOURS, { ...timeLeft });
  }
  return fillMessage(DrawPanelMessages.TIME_LEFT_MINUTES, { ...timeLeft });
}
