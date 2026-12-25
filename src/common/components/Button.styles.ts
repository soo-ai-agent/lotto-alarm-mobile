import { radius, size, space, typeScale } from '../design/tokens';
import { ButtonKind } from '../enums/button';
import type { Theme } from '../design/tokens';

export const buttonStyles = (theme: Theme) => {
  const backgroundColors: Record<ButtonKind, string> = {
    [ButtonKind.PRIMARY]: theme.primary,
    [ButtonKind.DANGER]: theme.danger,
    [ButtonKind.PLAIN]: 'transparent',
    [ButtonKind.LINK]: 'transparent',
    [ButtonKind.QUIET]: 'transparent',
  };
  const labelColors: Record<ButtonKind, string> = {
    [ButtonKind.PRIMARY]: theme.onPrimary,
    [ButtonKind.DANGER]: theme.surface,
    [ButtonKind.PLAIN]: theme.strong,
    [ButtonKind.LINK]: theme.primary,
    [ButtonKind.QUIET]: theme.muted,
  };
  return {
    iconSize: 22,
    button: (kind: ButtonKind, disabled: boolean) => {
      let minHeight: number = size.textButton;
      if (kind === ButtonKind.PRIMARY || kind === ButtonKind.DANGER) {
        minHeight = size.button;
      }
      let backgroundColor: string = backgroundColors[kind];
      if (disabled) {
        backgroundColor = theme.line;
      }
      return {
        minHeight,
        paddingHorizontal: space.md,
        borderRadius: radius.control,
        flexDirection: 'row' as const,
        gap: space.sm,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        backgroundColor,
      };
    },
    label: (kind: ButtonKind, disabled: boolean) => {
      let color: string = labelColors[kind];
      if (disabled) {
        color = theme.muted;
      }
      return { ...typeScale.body, fontWeight: '600' as const, color };
    },
  };
};
