import { ballSize, palette, size, space, typeScale } from '../../common/design/tokens';
import { GameResultKind } from '../enums/ticketCard';
import type { Theme } from '../../common/design/tokens';

const BALLS_PER_GAME: number = 6;
const GAME_LABEL_WIDTH: number = 16;
const BADGE_RADIUS: number = 6;

export const gameRowStyles = (theme: Theme) => {
  /** 등수 표시의 바탕 — 3~5등은 노랑, 1·2등은 파랑 */
  const rankColors: Record<GameResultKind, string> = {
    [GameResultKind.PENDING]: 'transparent',
    [GameResultKind.NO_MATCH]: 'transparent',
    [GameResultKind.PRIZE]: palette.win,
    [GameResultKind.TOP_PRIZE]: theme.primary,
  };
  return {
    row: {
      minHeight: size.touch,
      flexDirection: 'row' as const,
      flexWrap: 'wrap' as const,
      alignItems: 'center' as const,
      columnGap: space.sm,
      rowGap: space.xs,
    },
    label: { ...typeScale.body, fontWeight: '700' as const, width: GAME_LABEL_WIDTH, color: theme.strong },
    /** 공 여섯 개를 글자와 결과 칸 사이에 고르게 펼친다 — 간격은 공 사이 8 까지만 벌어진다 */
    balls: (scale: number) => ({
      flexGrow: 1,
      flexDirection: 'row' as const,
      justifyContent: 'space-between' as const,
      // 글자를 키워 줄이 빠듯해도 공끼리 맞닿지 않는다 — 안 들어가면 결과가 아랫줄로 내려간다
      gap: space.xs,
      maxWidth: ballSize.row * scale * BALLS_PER_GAME + space.sm * (BALLS_PER_GAME - 1),
    }),
    result: { marginLeft: 'auto' as const, minWidth: size.touch, alignItems: 'flex-end' as const },
    badge: (kind: GameResultKind) => ({
      paddingHorizontal: space.sm,
      paddingVertical: space.xxs,
      borderRadius: BADGE_RADIUS,
      backgroundColor: rankColors[kind],
    }),
    badgeText: (kind: GameResultKind) => {
      let color: string = palette.onWin;
      if (kind === GameResultKind.TOP_PRIZE) {
        color = theme.onPrimary;
      }
      return { ...typeScale.caption, fontWeight: '700' as const, color };
    },
    noMatch: { ...typeScale.caption, color: theme.muted },
  };
};
