import { ballFont, ballSize, palette, tabularNumbers } from '../design/tokens';
import { BallLook, BallSize } from '../enums/lotto';
import type { Theme } from '../design/tokens';

const BALL_RANGE_SIZE: number = 10;
const BONUS_RING_WIDTH: number = 2;

/** 번호 구간의 공 색 — 직접 입력 번호판의 고른 칸도 같은 색으로 채운다 */
export function ballColor(value: number): string {
  const { first, second, third, fourth, fifth } = palette.ball;
  const bucket: number = Math.ceil(value / BALL_RANGE_SIZE);
  if (bucket <= 1) {
    return first;
  }
  if (bucket === 2) {
    return second;
  }
  if (bucket === 3) {
    return third;
  }
  if (bucket === 4) {
    return fourth;
  }
  return fifth;
}

export const ballStyles = (theme: Theme) => ({
  /** 공 크기는 글자 크기 설정의 배율을 함께 따른다 */
  ball: (size: BallSize, look: BallLook, value: number, scale: number) => {
    const diameter: number = ballSize[size] * scale;
    let backgroundColor: string = ballColor(value);
    let borderWidth: number = 0;
    let borderColor: string = 'transparent';
    if (look === BallLook.PLAIN) {
      backgroundColor = theme.inset;
    }
    if (look === BallLook.MISSED) {
      backgroundColor = 'transparent';
    }
    if (look === BallLook.BONUS) {
      borderWidth = BONUS_RING_WIDTH;
      borderColor = theme.primary;
    }
    return {
      width: diameter,
      height: diameter,
      borderRadius: diameter / 2,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      backgroundColor,
      borderWidth,
      borderColor,
    };
  },
  label: (size: BallSize, look: BallLook) => {
    let color: string = palette.ballInk;
    if (look === BallLook.PLAIN) {
      color = theme.strong;
    }
    if (look === BallLook.MISSED) {
      color = theme.muted;
    }
    return { ...ballFont[size], ...tabularNumbers, fontWeight: '700' as const, color };
  },
});
