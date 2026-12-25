import React from 'react';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { NavBar } from '../../common/components/NavBar';
import { SegmentedControl } from '../../common/components/SegmentedControl';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { useSettings, type SettingsView } from '../hooks/useSettings';
import { settingsStyles } from './Settings.styles';
import { SettingsMessages } from '../enums/messages';

/** 묶음 이름으로 나누고 줄 사이 선은 쓰지 않는다 */
export default function SettingsScreen(): React.ReactElement {
  const view: SettingsView = useSettings();
  const styles = useStyles(settingsStyles);

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <NavBar title={SettingsMessages.TITLE} onBack={view.onBack} />

        <ScrollView contentContainerStyle={styles.scroll}>
          <AppText accessibilityRole="header" style={styles.sectionTitle}>{SettingsMessages.ALERT_SECTION}</AppText>
          <View style={styles.switchRow}>
            <View style={styles.switchTexts}>
              <AppText style={styles.label}>{SettingsMessages.DRAW_ALERT}</AppText>
              <AppText style={styles.note}>{SettingsMessages.DRAW_ALERT_BODY}</AppText>
            </View>
            <Switch
              value={view.isAlertOn}
              onValueChange={view.onChangeAlert}
              trackColor={styles.switchTrack}
              accessibilityLabel={SettingsMessages.DRAW_ALERT}
            />
          </View>

          <AppText accessibilityRole="header" style={styles.sectionTitle}>{SettingsMessages.VIEW_SECTION}</AppText>
          <View style={styles.field}>
            <AppText style={styles.label}>{SettingsMessages.COLOR_MODE}</AppText>
            <SegmentedControl options={view.colorModeOptions} accessibilityLabel={SettingsMessages.COLOR_MODE} />
          </View>
          <View style={styles.field}>
            <AppText style={styles.label}>{SettingsMessages.TEXT_SIZE}</AppText>
            <SegmentedControl options={view.textSizeOptions} accessibilityLabel={SettingsMessages.TEXT_SIZE} />
          </View>

          <AppText accessibilityRole="header" style={styles.sectionTitle}>{SettingsMessages.INFO_SECTION}</AppText>
          <Pressable onPress={view.onOpenLicenses} accessibilityRole="button" style={styles.linkRow}>
            <AppText style={styles.label}>{SettingsMessages.LICENSES}</AppText>
            <Icon name={IconName.CHEVRON_RIGHT} size={styles.linkIconSize} color={styles.linkIconColor} />
          </Pressable>
          <Pressable onPress={view.onOpenPrivacy} accessibilityRole="link" style={styles.linkRow}>
            <AppText style={styles.label}>{SettingsMessages.PRIVACY}</AppText>
            <Icon name={IconName.CHEVRON_RIGHT} size={styles.linkIconSize} color={styles.linkIconColor} />
          </Pressable>
          <AppText style={styles.notice}>{SettingsMessages.UNOFFICIAL}</AppText>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
