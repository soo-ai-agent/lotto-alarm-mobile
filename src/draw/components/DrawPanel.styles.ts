import { ballSize, radius, space, tabularNumbers, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const PRIZE_ROW_MIN_HEIGHT: number = 56;
/** 당첨번호와 보너스 번호 사이 '+' 가 차지하는 폭 */
const PLUS_WIDTH: number = 14;
const LOGO_SIZE: number = 28;
const LOGO_TILE_SIZE: number = 32;
const LOGO_TILE_RADIUS: number = 8;

export const drawPanelStyles = (theme: Theme) => ({
  panel: {
    marginTop: space.md,
    marginHorizontal: space.screen,
    paddingTop: space.lg,
    paddingBottom: space.xs,
    alignItems: 'center' as const,
    gap: space.md,
  },
  /** 남은 시간은 옅은 파랑 카드에 담아 홈에서 한눈에 띄게 한다 — 글자 색은 그대로 둬 누르는 것으로 보이지 않게 */
  countdown: {
    marginTop: space.md,
    marginHorizontal: space.screen,
    paddingVertical: space.lg,
    paddingHorizontal: space.lg,
    alignItems: 'center' as const,
    gap: space.sm,
    borderRadius: radius.card,
    backgroundColor: theme.tint,
  },
  /** 남은 시간 카드의 첫 줄 — 앱 마크(알려 주는 종)와 무엇까지 남았는지 */
  countdownLabel: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  /** 로고가 남색이라 다크에서는 밝은 타일 위에 둔다 */
  logoTile: {
    width: LOGO_TILE_SIZE,
    height: LOGO_TILE_SIZE,
    borderRadius: LOGO_TILE_RADIUS,
    backgroundColor: theme.logoBg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  logo: { width: LOGO_SIZE, height: LOGO_SIZE },
  /** 당첨번호도 남은 시간과 같은 옅은 파랑 카드에 담아 아래 내 용지 카드와 가른다 */
  numbers: {
    marginTop: space.md,
    marginHorizontal: space.screen,
    paddingVertical: space.lg,
    // 글자를 키워도 보너스 번호까지 한 줄에 들어가도록 옆 여백을 줄인다
    paddingHorizontal: space.md,
    alignItems: 'center' as const,
    borderRadius: radius.card,
    backgroundColor: theme.tint,
  },
  label: { ...typeScale.body, color: theme.muted, textAlign: 'center' as const },
  timeLeft: { ...typeScale.amount, ...tabularNumbers, color: theme.strong, textAlign: 'center' as const },
  note: { ...typeScale.caption, color: theme.muted, textAlign: 'center' as const },
  title: { ...typeScale.headline, color: theme.strong, textAlign: 'center' as const },
  noticeBody: { ...typeScale.caption, color: theme.muted, textAlign: 'center' as const },
  balls: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.xs,
  },
  bonus: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.xs },
  plus: {
    ...typeScale.headline, fontWeight: '400' as const, width: PLUS_WIDTH, textAlign: 'center' as const,
    color: theme.muted,
  },
  plusSpace: { width: PLUS_WIDTH },
  emptyBall: (scale: number) => {
    const diameter: number = ballSize.row * scale;
    return { width: diameter, height: diameter, borderRadius: diameter / 2, backgroundColor: theme.line };
  },
  table: { marginTop: space.md, marginHorizontal: space.screen },
  prizeRow: (isFirst: boolean) => {
    let borderTopWidth: number = 1;
    if (isFirst) {
      borderTopWidth = 0;
    }
    return {
      minHeight: PRIZE_ROW_MIN_HEIGHT,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      gap: space.md,
      borderTopWidth,
      borderTopColor: theme.line,
    };
  },
  prizeRank: { ...typeScale.body, fontWeight: '700' as const, color: theme.strong },
  prizeValues: { alignItems: 'flex-end' as const },
  prizeAmount: { ...typeScale.body, ...tabularNumbers, fontWeight: '700' as const, color: theme.strong },
  prizeCount: { ...typeScale.caption, ...tabularNumbers, color: theme.muted },
});
