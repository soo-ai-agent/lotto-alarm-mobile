import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

const FADE_IN_MS: number = 250;
const POP_IN_MS: number = 500;
const FALL_MS: number = 2600;

function popIn(pop: Animated.Value): Animated.CompositeAnimation {
  return Animated.sequence([
    Animated.timing(pop, {
      toValue: 1.06,
      duration: POP_IN_MS * 0.55,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }),
    Animated.timing(pop, {
      toValue: 1,
      duration: POP_IN_MS * 0.45,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }),
  ]);
}

interface Entrance {
  fade: Animated.Value;
  pop: Animated.Value;
  /** 번호 공이 떨어지는 진행 0~1 — 움직임 줄이기를 켰으면 0 에 머문다 */
  fall: Animated.Value;
}

export function useEntrance(isReduceMotionEnabled: boolean): Entrance {
  const fade = useMemo(() => new Animated.Value(0), []);
  const pop = useMemo(() => new Animated.Value(0.72), []);
  const fall = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const fadeIn: Animated.CompositeAnimation = Animated.timing(fade, {
      toValue: 1,
      duration: FADE_IN_MS,
      useNativeDriver: true,
    });
    const falling: Animated.CompositeAnimation = Animated.timing(fall, {
      toValue: 1,
      duration: FALL_MS,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    let entrance: Animated.CompositeAnimation = Animated.parallel([fadeIn, popIn(pop), falling]);
    if (isReduceMotionEnabled) {
      pop.setValue(1);
      entrance = fadeIn;
    }
    entrance.start();
    return () => entrance.stop();
  }, [fade, pop, fall, isReduceMotionEnabled]);

  return { fade, pop, fall };
}
