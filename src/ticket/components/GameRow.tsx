import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { useTextScale } from '../../common/design/useTextScale';
import { BallSize } from '../../common/enums/lotto';
import { GameResultKind } from '../enums/ticketCard';
import { gameRowStyles } from './GameRow.styles';
import type { GameRowView } from '../lib/ticketCards';

/** 용지 안의 게임 한 줄 — 게임 글자 · 번호 공 6개 · 결과. 당첨 줄은 결과 칸의 등수 표시로만 알린다 */
export function GameRow({ label, balls, result }: GameRowView): React.ReactElement {
  const styles = useStyles(gameRowStyles);
  const scale: number = useTextScale();

  const ballViews: React.ReactElement[] = [];
  for (const ball of balls) {
    ballViews.push(<Ball key={ball.value} value={ball.value} size={BallSize.ROW} look={ball.look} />);
  }
  const isBadge: boolean = result.kind === GameResultKind.PRIZE || result.kind === GameResultKind.TOP_PRIZE;

  return (
    <View style={styles.row}>
      <AppText style={styles.label}>{label}</AppText>
      <View style={styles.balls(scale)}>{ballViews}</View>
      {/* 글자를 키워 한 줄에 안 들어가면 결과가 번호 아래로 내려간다 */}
      <View style={styles.result}>
        {isBadge && (
          <View style={styles.badge(result.kind)}>
            <AppText style={styles.badgeText(result.kind)}>{result.text}</AppText>
          </View>
        )}
        {result.kind === GameResultKind.NO_MATCH && <AppText style={styles.noMatch}>{result.text}</AppText>}
      </View>
    </View>
  );
}
