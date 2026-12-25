import { radius, size, space, tabularNumbers, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketCardStyles = (theme: Theme) => ({
  /** 당첨금 줄이 누르는 영역(44)을 품고 있어, 그 줄이 있으면 아래 여백을 줄인다 */
  card: (hasClaim: boolean) => {
    let paddingBottom: number = space.lg;
    if (hasClaim) {
      paddingBottom = space.xs;
    }
    return {
      backgroundColor: theme.well,
      borderRadius: radius.card,
      paddingTop: space.sm,
      paddingHorizontal: space.lg,
      paddingBottom,
      gap: space.xs,
    };
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.sm,
  },
  /** 이름을 누르면 이름 시트가 열린다 — 긴 이름은 삭제 버튼 앞에서 줄인다 */
  renameButton: {
    flexShrink: 1,
    minHeight: size.touch,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.xs,
  },
  title: { ...typeScale.body, flexShrink: 1, fontWeight: '700' as const, color: theme.strong },
  renameIconSize: 16,
  renameIconColor: theme.muted,
  deleteButton: {
    minWidth: size.touch,
    minHeight: size.touch,
    alignItems: 'flex-end' as const,
    justifyContent: 'center' as const,
  },
  /** 삭제는 회색 글자로 둔다 — 위험색은 삭제 확인 시트에서만 쓴다 */
  deleteLabel: { ...typeScale.caption, color: theme.muted },
  claim: {
    marginTop: space.sm,
    borderTopWidth: 1,
    borderTopColor: theme.line,
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    columnGap: space.md,
  },
  prize: { ...typeScale.headline, ...tabularNumbers, color: theme.strong },
  payoutButton: { minHeight: size.touch, flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.xxs },
  payoutLabel: { ...typeScale.body, fontWeight: '700' as const, color: theme.primary },
  payoutIconSize: 20,
  payoutIconColor: theme.primary,
});
