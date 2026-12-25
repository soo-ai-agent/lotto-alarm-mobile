import { useRef } from 'react';
import type { GestureResponderEvent, ViewProps } from 'react-native';
import type { RoundNavView } from './useRoundSelect';

/** 이만큼 옆으로 끌어야 회차를 바꾼다 — 세로 스크롤 중의 작은 흔들림은 넘기지 않는다 */
const SWIPE_DISTANCE: number = 56;
/** 가로 끌기로 보기 시작하는 거리 */
const SWIPE_START_DISTANCE: number = 12;
/** 가로로 움직인 거리가 세로의 이 배수를 넘어야 가로 끌기로 본다 */
const HORIZONTAL_RATIO: number = 2;

export type RoundSwipeHandlers = Pick<ViewProps, 'onStartShouldSetResponderCapture' | 'onMoveShouldSetResponder' | 'onResponderRelease'>;

interface TouchPoint {
  x: number;
  y: number;
}

/** 화면을 왼쪽으로 끌면 다음 회차, 오른쪽으로 끌면 이전 회차 — 회차 이동 줄의 양옆 버튼과 같은 일을 한다 */
export function useRoundSwipe(nav: RoundNavView): RoundSwipeHandlers {
  const start = useRef<TouchPoint>({ x: 0, y: 0 });

  return {
    // 누른 자리만 적어 두고 누르기는 안쪽(버튼·탭)에 그대로 넘긴다
    onStartShouldSetResponderCapture: (event: GestureResponderEvent) => {
      start.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
      return false;
    },
    // 옆으로 넘기는 용지 묶음 위에서는 그 묶음이 먼저 끌기를 가져가 여기까지 오지 않는다
    onMoveShouldSetResponder: (event: GestureResponderEvent) => {
      const dx: number = Math.abs(event.nativeEvent.pageX - start.current.x);
      const dy: number = Math.abs(event.nativeEvent.pageY - start.current.y);
      return dx > SWIPE_START_DISTANCE && dx > dy * HORIZONTAL_RATIO;
    },
    onResponderRelease: (event: GestureResponderEvent) => {
      const dx: number = event.nativeEvent.pageX - start.current.x;
      if (dx <= -SWIPE_DISTANCE && nav.canGoNext) {
        nav.onNext();
      }
      if (dx >= SWIPE_DISTANCE && nav.canGoPrevious) {
        nav.onPrevious();
      }
    },
  };
}
