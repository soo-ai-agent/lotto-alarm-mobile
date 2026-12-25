import { toDrawPanel, type DrawPanelContent, type DrawPanelSource } from '../lib/drawPanel';
import { DrawPanelKind, DrawTab } from '../enums/drawPanel';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { sampleDraw } from '../../common/__tests__/fixtures';

// 1254회는 2026-12-12(토) 20:35 KST(11:35 UTC)에 추첨하고 20:00 KST 에 판매를 마감한다
const ROUND: number = 1254;
const DAY_BEFORE: Date = new Date('2026-12-11T07:05:00Z');
const AFTER_SALES_CLOSE: Date = new Date('2026-12-12T11:06:20Z');
const AFTER_DRAW: Date = new Date('2026-12-12T11:40:00Z');

const waiting: DrawPanelSource = {
  round: ROUND, now: DAY_BEFORE, hasTicket: false, drawState: { status: DrawStatus.WAITING }, tab: DrawTab.NUMBERS,
  hasFetchFailed: false,
};
const drawn: DrawPanelSource = {
  ...waiting, now: AFTER_DRAW, drawState: { status: DrawStatus.DRAWN, draw: sampleDraw },
};

describe('추첨 전', () => {
  it('용지가 없으면 판매 마감까지 남은 시간을 센다', () => {
    expect(toDrawPanel(waiting)).toEqual({
      kind: DrawPanelKind.COUNTDOWN, label: '판매 마감까지', timeLeft: '1일 3시간 55분', note: '토요일 오후 8시에 판매가 끝나요',
    });
  });

  it('용지가 있으면 추첨까지 남은 시간을 센다', () => {
    expect(toDrawPanel({ ...waiting, hasTicket: true })).toEqual({
      kind: DrawPanelKind.COUNTDOWN, label: '추첨까지', timeLeft: '1일 4시간 30분', note: '12월 12일(토) 오후 8시 35분 추첨',
    });
  });

  it('판매 마감 뒤에는 용지가 없어도 추첨까지 세고, 1시간 아래는 분·초로 센다', () => {
    expect(toDrawPanel({ ...waiting, now: AFTER_SALES_CLOSE })).toEqual({
      kind: DrawPanelKind.COUNTDOWN, label: '판매가 끝났어요 · 추첨까지', timeLeft: '28분 40초', note: '오후 8시 35분 추첨',
    });
  });
});

describe('추첨 시각 뒤 결과가 없을 때', () => {
  it('추첨 중이라고 알린다', () => {
    expect(toDrawPanel({ ...waiting, now: AFTER_DRAW })).toMatchObject({
      kind: DrawPanelKind.WAITING, title: '지금 추첨 중이에요',
    });
  });

  it('조회 중이면 확인하고 있다고 알린다', () => {
    const content: DrawPanelContent = toDrawPanel({
      ...waiting, now: AFTER_DRAW, drawState: { status: DrawStatus.CHECKING },
    });
    expect(content).toMatchObject({ kind: DrawPanelKind.WAITING, title: '결과를 확인하고 있어요' });
  });

  it('조회에 실패했으면 그 자리에서 알리고 다시 시도를 연다', () => {
    expect(toDrawPanel({ ...waiting, now: AFTER_DRAW, hasFetchFailed: true })).toMatchObject({
      kind: DrawPanelKind.NOTICE, title: '결과를 불러오지 못했어요', canRetry: true,
    });
  });
});

describe('추첨 완료', () => {
  it('당첨번호 탭은 당첨번호와 보너스 번호를 낸다', () => {
    expect(toDrawPanel(drawn)).toEqual({ kind: DrawPanelKind.NUMBERS, numbers: [3, 11, 17, 26, 34, 42], bonus: 7 });
  });

  it('당첨금액 탭은 1~5등의 당첨금과 당첨 게임 수를 낸다', () => {
    const content: DrawPanelContent = toDrawPanel({ ...drawn, tab: DrawTab.PRIZES });
    expect(content).toMatchObject({ kind: DrawPanelKind.PRIZES });
    if (content.kind === DrawPanelKind.PRIZES) {
      expect(content.rows).toHaveLength(5);
      expect(content.rows[4]).toEqual({
        rank: Rank.FIFTH, rankLabel: '5등', amount: '5,000원', countLabel: '2,439,186게임',
      });
    }
  });
});
