import React from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHome, type HomeView } from '../hooks/useHome';
import { useStyles } from '../../common/design/useStyles';
import { homeStyles } from './Home.styles';
import { MyTickets } from '../components/MyTickets';
import { Button } from '../../common/components/Button';
import { UnderlineTabs } from '../../common/components/UnderlineTabs';
import { ButtonKind } from '../../common/enums/button';
import { RoundNav } from '../../round/components/RoundNav';
import { RoundSelectSheet } from '../../round/components/RoundSelectSheet';
import { DrawPanel } from '../../draw/components/DrawPanel';
import { Celebration } from '../../draw/components/Celebration';
import { DrawTabMessages } from '../../draw/enums/messages';
import { HomeMessages } from '../enums/messages';
import { TicketDeleteSheet } from '../../ticket/components/TicketDeleteSheet';
import { TicketRenameSheet } from '../../ticket/components/TicketRenameSheet';
import { PayoutSheet } from '../../ticket/components/PayoutSheet';
import { AdBanner } from '../../ads/AdBanner';

export default function HomeScreen(): React.ReactElement {
  const view: HomeView = useHome();
  const styles = useStyles(homeStyles);

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <View style={styles.swipeArea} {...view.roundSwipe}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            refreshControl={<RefreshControl refreshing={view.isRefreshing} onRefresh={view.onRefresh} />}
          >
            <RoundNav {...view.roundNav} />
            {view.drawTabs.length > 0 && (
              <View style={styles.drawTabs}>
                <UnderlineTabs tabs={view.drawTabs} accessibilityLabel={DrawTabMessages.LABEL} />
              </View>
            )}
            <DrawPanel content={view.drawPanel} onRetry={view.onRetry} />
            {view.isMyTicketsVisible && <MyTickets {...view.myTickets} onRegister={view.onOpenScan} />}
            {view.isMyTicketsVisible && view.myTickets.cards.length > 0 && (
              <View style={styles.cta}>
                <Button label={HomeMessages.ADD_TICKET_CTA} kind={ButtonKind.PRIMARY} onPress={view.onOpenScan} />
              </View>
            )}
            <View style={styles.settings}>
              <Button label={HomeMessages.OPEN_SETTINGS} kind={ButtonKind.QUIET} onPress={view.onOpenSettings} />
            </View>
          </ScrollView>
        </View>
        {view.isAdVisible && <AdBanner />}
      </SafeAreaView>

      <RoundSelectSheet {...view.roundSelectSheet} />
      <TicketRenameSheet {...view.myTickets.ticketRename} />
      <TicketDeleteSheet {...view.myTickets.ticketDelete} />
      <PayoutSheet {...view.myTickets.payoutGuide} />

      {view.celebrationState.isShown && (
        <Celebration celebration={view.celebrationState.celebration} onDismiss={view.onDismissCelebration} />
      )}
    </View>
  );
}
