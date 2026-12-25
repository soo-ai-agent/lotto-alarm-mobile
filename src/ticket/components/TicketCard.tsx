import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { Rank } from '../../common/enums/lotto';
import { GameRow } from './GameRow';
import { TicketCardMessages } from '../enums/messages';
import { ticketCardStyles } from './TicketCard.styles';
import type { TicketCardView } from '../lib/ticketCards';

interface TicketCardProps {
  card: TicketCardView;
  onAskRename: () => void;
  onAskDelete: () => void;
  onOpenPayout: (rank: Rank) => void;
}

/** 그 회차의 내 용지 한 장 — 옅은 회색 면. 당첨 게임이 있으면 맨 아래 한 줄에 당첨금 합계와 받는 방법을 둔다 */
export function TicketCard({ card, onAskRename, onAskDelete, onOpenPayout }: TicketCardProps): React.ReactElement {
  const styles = useStyles(ticketCardStyles);
  const { claim } = card;

  const rows: React.ReactElement[] = [];
  for (const game of card.games) {
    rows.push(<GameRow key={game.label} {...game} />);
  }

  return (
    <View style={styles.card(claim.hasPrize)}>
      <View style={styles.header}>
        <Pressable
          onPress={onAskRename}
          accessibilityRole="button"
          accessibilityLabel={card.renameLabel}
          style={styles.renameButton}
        >
          <AppText style={styles.title} numberOfLines={1}>{card.title}</AppText>
          <Icon name={IconName.EDIT} size={styles.renameIconSize} color={styles.renameIconColor} />
        </Pressable>
        <Pressable
          onPress={onAskDelete}
          accessibilityRole="button"
          accessibilityLabel={card.deleteLabel}
          style={styles.deleteButton}
        >
          <AppText style={styles.deleteLabel}>{TicketCardMessages.DELETE}</AppText>
        </Pressable>
      </View>
      {rows}
      {claim.hasPrize && (
        <View style={styles.claim}>
          <AppText style={styles.prize}>{claim.prizeLabel}</AppText>
          <Pressable onPress={() => onOpenPayout(claim.rank)} accessibilityRole="button" style={styles.payoutButton}>
            <AppText style={styles.payoutLabel}>{TicketCardMessages.PAYOUT}</AppText>
            <Icon name={IconName.CHEVRON_RIGHT} size={styles.payoutIconSize} color={styles.payoutIconColor} />
          </Pressable>
        </View>
      )}
    </View>
  );
}
