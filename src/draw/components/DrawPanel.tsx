import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { AppText } from '../../common/components/AppText';
import { Ball } from '../../common/components/Ball';
import { TextButton } from '../../common/components/TextButton';
import { useStyles } from '../../common/design/useStyles';
import { useTextScale } from '../../common/design/useTextScale';
import { BallLook, BallSize } from '../../common/enums/lotto';
import { DrawPanelKind } from '../enums/drawPanel';
import { DrawPanelMessages } from '../enums/messages';
import { drawPanelStyles } from './DrawPanel.styles';
import type { DrawPanelContent } from '../lib/drawPanel';

const LOGO_SYMBOL = require('../../../assets/logo-symbol.png');

interface DrawPanelProps {
  content: DrawPanelContent;
  onRetry: () => void;
}

/** 추첨 현황 — 상자 없이 바탕 위에 놓는다. 로딩과 조회 실패도 팝업 없이 이 자리에서 알린다 */
export function DrawPanel({ content, onRetry }: DrawPanelProps): React.ReactElement {
  const styles = useStyles(drawPanelStyles);

  switch (content.kind) {
    case DrawPanelKind.COUNTDOWN:
      return (
        <View accessibilityLabel={DrawPanelMessages.LABEL} style={styles.countdown}>
          <View style={styles.countdownLabel}>
            <View style={styles.logoTile}>
              <Image source={LOGO_SYMBOL} style={styles.logo} accessible={false} />
            </View>
            <AppText style={styles.label}>{content.label}</AppText>
          </View>
          <AppText style={styles.timeLeft}>{content.timeLeft}</AppText>
          <AppText style={styles.note}>{content.note}</AppText>
        </View>
      );
    case DrawPanelKind.WAITING:
      return (
        <View accessibilityLabel={DrawPanelMessages.LABEL} style={styles.panel}>
          <AppText accessibilityRole="alert" style={styles.title}>{content.title}</AppText>
          <EmptyBalls />
          {content.note !== '' && <AppText style={styles.note}>{content.note}</AppText>}
        </View>
      );
    case DrawPanelKind.NUMBERS:
      return <DrawnNumbers content={content} />;
    case DrawPanelKind.PRIZES:
      return <PrizeTable content={content} />;
    case DrawPanelKind.NOTICE:
      return (
        <View accessibilityLabel={DrawPanelMessages.LABEL} style={styles.panel}>
          <AppText style={styles.title}>{content.title}</AppText>
          {content.body !== '' && <AppText style={styles.noticeBody}>{content.body}</AppText>}
          {content.canRetry && <TextButton label={DrawPanelMessages.RETRY} onPress={onRetry} />}
        </View>
      );
  }
}

const DRAWN_NUMBER_COUNT: number = 6;

/** 결과를 기다리는 동안 당첨번호 자리를 빈 공으로 잡아 둔다 */
function EmptyBalls(): React.ReactElement {
  const styles = useStyles(drawPanelStyles);
  const scale: number = useTextScale();
  const balls: React.ReactElement[] = [];
  for (let position = 0; position < DRAWN_NUMBER_COUNT; position += 1) {
    balls.push(<View key={position} style={styles.emptyBall(scale)} />);
  }
  return (
    <View style={styles.balls} accessible={false}>
      {balls}
      <View style={styles.bonus}>
        <View style={styles.plusSpace} />
        <View style={styles.emptyBall(scale)} />
      </View>
    </View>
  );
}

type NumbersContent = Extract<DrawPanelContent, { kind: DrawPanelKind.NUMBERS }>;

function DrawnNumbers({ content }: { content: NumbersContent }): React.ReactElement {
  const styles = useStyles(drawPanelStyles);
  const balls: React.ReactElement[] = [];
  for (const number of content.numbers) {
    balls.push(<Ball key={number} value={number} size={BallSize.DRAW} look={BallLook.FILLED} />);
  }
  return (
    <View accessibilityLabel={DrawPanelMessages.LABEL} style={styles.panel}>
      <View style={styles.balls}>
        {balls}
        <View style={styles.bonus}>
          <AppText style={styles.plus}>{DrawPanelMessages.PLUS}</AppText>
          <Ball value={content.bonus} size={BallSize.DRAW} look={BallLook.FILLED} />
        </View>
      </View>
      {!content.firstPrize.isAnnounced && <AppText style={styles.label}>{DrawPanelMessages.PRIZE_PENDING}</AppText>}
      {content.firstPrize.isAnnounced && (
        <View style={styles.firstPrize}>
          <AppText style={styles.firstPrizeLabel}>
            {DrawPanelMessages.FIRST_PRIZE}{' '}
            <AppText style={styles.firstPrizeAmount}>{content.firstPrize.amount}</AppText>
          </AppText>
          {content.firstPrize.countLabel !== '' && (
            <AppText style={styles.label}>{content.firstPrize.countLabel}</AppText>
          )}
        </View>
      )}
    </View>
  );
}

type PrizesContent = Extract<DrawPanelContent, { kind: DrawPanelKind.PRIZES }>;

function PrizeTable({ content }: { content: PrizesContent }): React.ReactElement {
  const styles = useStyles(drawPanelStyles);
  const rows: React.ReactElement[] = [];
  for (const [index, row] of content.rows.entries()) {
    rows.push(
      <View key={row.rank} style={styles.prizeRow(index === 0)}>
        <AppText style={styles.prizeRank}>{row.rankLabel}</AppText>
        <View style={styles.prizeValues}>
          <AppText style={styles.prizeAmount}>{row.amount}</AppText>
          {row.countLabel !== '' && <AppText style={styles.prizeCount}>{row.countLabel}</AppText>}
        </View>
      </View>,
    );
  }
  return <View accessibilityLabel={DrawPanelMessages.LABEL} style={styles.table}>{rows}</View>;
}
