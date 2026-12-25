import { Animated, StyleSheet } from 'react-native';
import { ballSize } from '../../common/design/tokens';
import type { DimensionValue } from 'react-native';

interface FallingBall {
  value: number;
  left: DimensionValue;
  /** 전체 진행(0~1) 중 이 공이 떨어지기 시작하는 때 */
  start: number;
}

/** 공 하나가 화면을 지나는 데 쓰는 진행 구간 */
const FALL_SPAN: number = 0.55;
/** 글자를 키워 공이 커져도 시작과 끝에 화면 밖에 있도록 둔 여유 */
const OFFSCREEN: number = ballSize.draw * 2;

/** 번호에 뜻은 없다 — 구간 색이 섞이고, 앞의 여섯 개만 써도 화면 폭에 고르게 퍼지도록 골랐다 */
export const FALLING_BALLS: readonly FallingBall[] = [
  { value: 3, left: '6%', start: 0 },
  { value: 27, left: '78%', start: 0.05 },
  { value: 15, left: '40%', start: 0.1 },
  { value: 44, left: '22%', start: 0.16 },
  { value: 36, left: '62%', start: 0.2 },
  { value: 9, left: '90%', start: 0.24 },
  { value: 21, left: '14%', start: 0.28 },
  { value: 42, left: '52%', start: 0.31 },
  { value: 18, left: '70%', start: 0.35 },
  { value: 33, left: '30%', start: 0.38 },
  { value: 7, left: '84%', start: 0.42 },
  { value: 24, left: '2%', start: 0.45 },
];

export const fallingBallsStyles = () => ({
  layer: StyleSheet.absoluteFill,
  ball: (ball: FallingBall, fall: Animated.Value, windowHeight: number) => ({
    position: 'absolute' as const,
    left: ball.left,
    top: -OFFSCREEN,
    transform: [{
      translateY: fall.interpolate({
        inputRange: [ball.start, ball.start + FALL_SPAN],
        outputRange: [0, windowHeight + OFFSCREEN * 2],
        extrapolate: 'clamp',
      }),
    }],
  }),
});
