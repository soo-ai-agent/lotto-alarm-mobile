import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Route } from '../common/enums/routes';
import type { RootStackParamList } from '../common/types/navigation';
import Bootstrap from '../onboarding/screens/Bootstrap';
import Onboarding from '../onboarding/screens/Onboarding';
import Home from '../home/screens/Home';
import Scan from '../scan/screens/Scan';
import Manual from '../manual/screens/Manual';
import Settings from '../settings/screens/Settings';
import Licenses from '../settings/screens/Licenses';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function Router(): React.ReactElement {
  return (
    <Stack.Navigator
      initialRouteName={Route.BOOTSTRAP}
      screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 220 }}
    >
      <Stack.Screen name={Route.BOOTSTRAP} component={Bootstrap} />
      <Stack.Screen name={Route.ONBOARDING} component={Onboarding} />
      <Stack.Screen name={Route.HOME} component={Home} />
      <Stack.Screen name={Route.SCAN} component={Scan} />
      <Stack.Screen name={Route.MANUAL} component={Manual} />
      <Stack.Screen name={Route.SETTINGS} component={Settings} />
      <Stack.Screen name={Route.LICENSES} component={Licenses} />
    </Stack.Navigator>
  );
}
