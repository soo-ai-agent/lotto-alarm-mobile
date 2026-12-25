import { useEffect, useMemo, useState } from 'react';
import { Animated, Easing } from 'react-native';

const COUNT_UP_MS: number = 1000;

/** 0 에서 target 까지 올라가는 숫자 — 움직임 줄이기를 켰으면 처음부터 target 이다 */
export function useCountUp(target: number, isReduceMotionEnabled: boolean): number {
  const [count, setCount] = useState<number>(0);
  const progress = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const listenerId: string = progress.addListener(({ value }) => setCount(Math.round(target * value)));
    // 글자는 네이티브 드라이버로 바꿀 수 없다 — JS 에서 값을 받아 다시 그린다
    const countUp: Animated.CompositeAnimation = Animated.timing(progress, {
      toValue: 1,
      duration: COUNT_UP_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
    countUp.start();
    return () => {
      countUp.stop();
      progress.removeListener(listenerId);
    };
  }, [progress, target]);

  if (isReduceMotionEnabled) {
    return target;
  }
  return count;
}
