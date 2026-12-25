import { radius, size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketRenameSheetStyles = (theme: Theme) => ({
  texts: { gap: space.sm },
  title: { ...typeScale.title, color: theme.strong },
  /** 입력 칸은 AppText 가 아니라 글자 배율을 여기서 곱한다 */
  input: (scale: number) => ({
    minHeight: size.button,
    paddingHorizontal: space.md,
    borderRadius: radius.control,
    backgroundColor: theme.well,
    color: theme.strong,
    fontSize: typeScale.body.fontSize * scale,
  }),
  placeholderColor: theme.muted,
  hint: { ...typeScale.caption, color: theme.muted },
  actions: { gap: space.sm },
});
