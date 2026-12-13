import type { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { Route } from '../common/enums/routes';
import type { RootStackParamList } from '../common/types/navigation';

/** 딥링크 주소와 화면의 짝 — 화면을 더하면 Router.tsx 의 Stack.Screen 과 함께 여기도 늘린다 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      [Route.BOOTSTRAP]: '',
      [Route.ONBOARDING]: 'onboarding',
      [Route.HOME]: { path: 'home', parse: { round: Number } },
      [Route.SCAN]: { path: 'scan', parse: { round: Number } },
      [Route.MANUAL]: { path: 'manual', parse: { round: Number } },
      [Route.SETTINGS]: 'settings',
      [Route.LICENSES]: 'licenses',
    },
  },
};
