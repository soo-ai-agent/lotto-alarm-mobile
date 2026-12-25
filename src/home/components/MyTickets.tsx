import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { TicketCarousel } from '../../ticket/components/TicketCarousel';
import { Button } from '../../common/components/Button';
import { ButtonKind } from '../../common/enums/button';
import { IconName } from '../../common/enums/icon';
import { HomeMessages } from '../enums/messages';
import { EMPTY_SLOTS, myTicketsStyles } from './MyTickets.styles';
import type { MyTicketsView } from '../hooks/useMyTickets';

interface MyTicketsProps extends MyTicketsView {
  onRegister: () => void;
}

/** 홈의 내 용지 — 그 회차에 등록한 용지가 없으면 찍으면 얻는 것, 번호가 들어올 빈 자리, 찍기 버튼을 한 카드에 그린다 */
export function MyTickets({
  title, wonLabel, emptyTitle, cards, selectedIndex, pagerRef, pager, ticketRename, ticketDelete, payoutGuide, onRegister,
}: MyTicketsProps): React.ReactElement {
  const styles = useStyles(myTicketsStyles);

  if (cards.length === 0) {
    const slots: React.ReactElement[] = [];
    for (const slot of EMPTY_SLOTS) {
      slots.push(<View key={slot} style={styles.emptySlot} />);
    }
    return (
      <View style={styles.empty}>
        <AppText style={styles.emptyTitle}>{emptyTitle}</AppText>
        <View style={styles.emptySlots} accessible={false}>{slots}</View>
        <Button
          label={HomeMessages.REGISTER_CTA}
          kind={ButtonKind.PRIMARY}
          icon={IconName.CAMERA}
          onPress={onRegister}
        />
      </View>
    );
  }

  return (
    <View>
      <View style={styles.header}>
        <AppText style={styles.title}>{title}</AppText>
        {wonLabel !== '' && <View style={styles.wonBadge}><AppText style={styles.wonLabel}>{wonLabel}</AppText></View>}
      </View>
      <TicketCarousel
        cards={cards}
        selectedIndex={selectedIndex}
        pagerRef={pagerRef}
        pager={pager}
        onAskRename={ticketRename.onAsk}
        onAskDelete={ticketDelete.onAsk}
        onOpenPayout={payoutGuide.onOpen}
      />
    </View>
  );
}
