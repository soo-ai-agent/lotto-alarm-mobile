import { useContext } from 'react';
import { Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDrawAlert, type DrawAlertView } from '../../alert/hooks/useDrawAlert';
import { ViewSettingsContext, type ViewSettings } from '../../common/design/viewSettingsContext';
import { ColorMode, TextSize } from '../../common/enums/viewSettings';
import { ColorModeMessages, SettingsLinks, TextSizeMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { SelectOption } from '../../common/types/selectOption';

export interface SettingsView {
  isAlertOn: boolean;
  colorModeOptions: SelectOption[];
  textSizeOptions: SelectOption[];
  onChangeAlert: (isOn: boolean) => void;
  onOpenLicenses: () => void;
  onOpenPrivacy: () => void;
  onBack: () => void;
}

export function useSettings(): SettingsView {
  const navigation: StackNavigation = useNavigation();
  const drawAlert: DrawAlertView = useDrawAlert();
  const viewSettings: ViewSettings = useContext(ViewSettingsContext);

  const colorModeOptions: SelectOption[] = [];
  for (const mode of Object.values(ColorMode)) {
    colorModeOptions.push({
      key: mode, label: ColorModeMessages[mode], isSelected: mode === viewSettings.colorMode,
      onSelect: () => viewSettings.onChangeColorMode(mode),
    });
  }
  const textSizeOptions: SelectOption[] = [];
  for (const size of Object.values(TextSize)) {
    textSizeOptions.push({
      key: size, label: TextSizeMessages[size], isSelected: size === viewSettings.textSize,
      onSelect: () => viewSettings.onChangeTextSize(size),
    });
  }

  return {
    isAlertOn: drawAlert.isScheduled,
    colorModeOptions,
    textSizeOptions,
    onChangeAlert: drawAlert.onChangeAlert,
    onOpenLicenses: () => navigation.navigate(Route.LICENSES),
    onOpenPrivacy: () => void Linking.openURL(SettingsLinks.PRIVACY),
    onBack: () => navigation.goBack(),
  };
}
