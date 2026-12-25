import React from 'react';
import { Animated, useWindowDimensions, View } from 'react-native';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { BallLook, BallSize } from '../../common/enums/lotto';
import { FALLING_BALLS, fallingBallsStyles } from './FallingBalls.styles';

interface FallingBallsProps {
  count: number;
  fall: Animated.Value;
}

/** 당첨 화면 뒤로 번호 공이 위에서 아래로 한 번 지나간다 */
export function FallingBalls({ count, fall }: FallingBallsProps): React.ReactElement {
  const styles = useStyles(fallingBallsStyles);
  const { height } = useWindowDimensions();

  const balls: React.ReactElement[] = [];
  for (const ball of FALLING_BALLS.slice(0, count)) {
    balls.push(
      <Animated.View key={ball.value} style={styles.ball(ball, fall, height)}>
        <Ball value={ball.value} size={BallSize.DRAW} look={BallLook.FILLED} />
      </Animated.View>,
    );
  }
  return <View style={styles.layer} accessible={false}>{balls}</View>;
}
