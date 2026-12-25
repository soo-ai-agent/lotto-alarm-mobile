import { ballSize, palette, radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const WON_BADGE_RADIUS: number = 6;
/** 빈 카드에 그리는 번호 자리 — 한 게임의 번호 6개 */
export const EMPTY_SLOTS: number[] = [1, 2, 3, 4, 5, 6];

export const myTicketsStyles = (theme: Theme) => ({
  header: {
    paddingTop: space.xl,
    paddingHorizontal: space.screen,
    paddingBottom: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.sm,
  },
  title: { ...typeScale.headline, color: theme.strong },
  wonBadge: {
    paddingHorizontal: space.sm,
    paddingVertical: space.xxs,
    borderRadius: WON_BADGE_RADIUS,
    backgroundColor: palette.win,
  },
  wonLabel: { ...typeScale.caption, fontWeight: '700' as const, color: palette.onWin },
  empty: {
    marginTop: space.md,
    marginHorizontal: space.screen,
    padding: space.lg,
    borderRadius: radius.card,
    backgroundColor: theme.well,
    gap: space.lg,
  },
  emptyTitle: { ...typeScale.headline, color: theme.strong, textAlign: 'center' as const },
  emptySlots: { flexDirection: 'row' as const, justifyContent: 'center' as const, gap: space.sm },
  emptySlot: {
    width: ballSize.row,
    height: ballSize.row,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderStyle: 'dashed' as const,
    borderColor: theme.outline,
  },
});
